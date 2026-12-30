"""Rebuilds formulas of typeset (not scanned) math textbooks from exact glyph positions.

A PDF has no fractions or roots, only characters and drawn lines. Text extraction reads characters
alone, so "V = 1/3 A H" came out as "V = A H" with "1" and "3" on lines of their own. Here the lines
are read too: a bar with content centred above and below it is a fraction, a tick followed by a bar
is a root, small characters next to a bigger one are an index or a power. Nothing is guessed by a
model, and every printed character is accounted for (`lost` in the report must stay 0).

  python scripts/math_layout.py --input book.pdf --out items.json [--pages 60,175] [--show]
  npx tsx scripts/ingest-pdf.ts --input book.pdf --items items.json ...

Needs PyMuPDF. Output is linear text: (1/3)πR²H, √(x+1), x→x₀, {a ; b}.
"""
import argparse
import json
import re
import sys
from collections import Counter

import pymupdf

import ro_fonts

SUP = str.maketrans('0123456789+-−=()n', '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿ')
SUB = str.maketrans('0123456789+-−=()', '₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎')
OPEN = {'⎛': '(', '⎜': '(', '⎝': '(', '⎡': '[', '⎢': '[', '⎣': '[', '⎧': '{', '⎨': '{', '⎩': '{'}
CLOSE = {'⎞': ')', '⎟': ')', '⎠': ')', '⎤': ']', '⎥': ']', '⎦': ']', '⎫': '}', '⎬': '}', '⎭': '}'}
LIMITS = {'lim', 'max', 'min', 'inf', 'sup', '∑', '∏', '∫'}
NO_INDEX = re.compile(r'[=<>+−⋅·,.;:≤≥≠≈∈∉⊂⇔⇒→±∪∩([{~≡]$')  # these never carry an index themselves
TIMES = re.compile(r'^(Times|Segoe|Vollkorn|MSTT)')
ICONS = re.compile(r'^(Wingdings|ZapfDingbats)')
# letters that these two fonts draw as signs
SIGNS = {'MTExtra': {'I': '∩', 'U': '∪', 'o': '∘', 'm': '∓', 'M': '⋮', 'K': '…', 'r': '\u20d7'},
         'HornWModificat': {'R': 'ℝ', 'N': 'ℕ', 'Z': 'ℤ', 'Q': 'ℚ', 'I': '𝕀'}}
LANG = 'ru'  # --lang ro: Romanian letters are repaired instead of Cyrillic ones
AXIS = 0.25  # height of the fraction bar above the baseline, in font sizes


class Atom:
    __slots__ = ('s', 'x0', 'x1', 'base', 'size', 'top', 'bot', 'font', 'sub', 'sup', 'kind', 'sp', 'end')

    def __init__(self, s, x0, x1, base, size, top=None, bot=None, font='', kind='', sp=False):
        self.s, self.x0, self.x1, self.base, self.size = s, x0, x1, base, size
        self.top = base - 0.7 * size if top is None else top
        self.bot = base + 0.2 * size if bot is None else bot
        self.font, self.kind, self.sp = font, kind, sp
        self.sub = self.sup = ''
        self.end = x1  # right edge with indices

    @property
    def cx(self):
        return (self.x0 + self.x1) / 2

    @property
    def text(self):
        out = self.s
        if self.sub:
            out += script(self.sub, SUB, '_')
        if self.sup:
            out += script(self.sup, SUP, '^')
        return out


def script(s, table, mark):
    if re.fullmatch(r'[′″*°]+', s):
        return s
    lead = re.match(r'[′″]+', s)  # f′ with a power: keep the prime first
    if lead and mark == '^':
        return lead.group() + script(s[lead.end():].strip(), table, mark)
    if re.fullmatch(r'[0-9+\-−]+' if mark == '_' else r'[0-9+\-−n]+', s):
        return s.translate(table)
    return mark + s if len(s) == 1 or enclosed(s) else f'{mark}({s})'


def enclosed(s):
    """One pair of brackets around the whole text."""
    depth = 0
    for i, c in enumerate(s):
        depth += (c == '(') - (c == ')')
        if depth == 0:
            return s[0] == '(' and i == len(s) - 1
    return False


def wrap(s):
    return s if re.fullmatch(r'[\w.,°′₀-₉⁰¹²³⁴-⁹ⁿ]+|∞', s) else f'({s})'


def glyphs(page):
    """Characters as atoms, words of one font merged; tall bracket pieces apart."""
    chars, pieces, icons, source, seen = [], [], 0, Counter(), {}
    for b in page.get_text('rawdict', flags=pymupdf.TEXT_PRESERVE_WHITESPACE)['blocks']:
        for line in b.get('lines', []):
            if abs(line['dir'][1]) > 0.01:
                continue  # rotated marginal labels
            for sp in line['spans']:
                font, size = sp['font'], sp['size']
                for c in sp['chars']:
                    ch, (x0, _, x1, _), base = c['c'], c['bbox'], c['origin'][1]
                    if ICONS.match(font):
                        icons += bool(ch.strip())
                        continue
                    if LANG == 'ro':
                        ch = ro_fonts.fix(ch, font)
                    elif 0xC0 <= ord(ch) <= 0xFF and ch != '×' and not TIMES.match(font):
                        ch = bytes([ord(ch)]).decode('cp1251')
                    ch = SIGNS.get(font, {}).get(ch, ch)
                    if ch in OPEN or ch in CLOSE or ch == '⎪':
                        pieces.append((ch, x0, x1, base, size))
                        continue
                    if ch.strip():
                        key = (ch, round(size))
                        if any(abs(x0 - q[0]) < 1.4 and abs(base - q[1]) < 1.4 for q in seen.get(key, [])):
                            continue  # the shadow of a heading printed twice
                        seen.setdefault(key, []).append((x0, base))
                        source[ch] += 1
                    chars.append(Atom(ch, x0, x1, base, size, font=font))
    # words: neighbours in one font and size on one baseline; a space only leaves a mark
    chars.sort(key=lambda a: (round(a.base, 1), a.x0))
    out, prev, space = [], None, False
    for c in chars:
        if not c.s.strip():
            space = c if prev and abs(c.base - prev.base) < 0.6 else False
            continue
        same = prev and abs(c.base - prev.base) < 0.35
        gap = c.x0 - prev.x1 if same else 99
        if (same and not space and prev.s != 'lim' and prev.font == c.font and abs(prev.size - c.size) < 0.2 and -0.25 * c.size < gap < 0.16 * c.size
                and re.search(r'[^\W_]$', prev.s) and re.match(r'[^\W_]', c.s)
                and prev.s[-1].isdigit() == c.s.isdigit()):
            prev.s += c.s
            prev.x1 = prev.end = max(prev.x1, c.x1)
        else:
            c.sp = bool(space) and same
            out.append(c)
            prev = c
        space = False
    for v in [a for a in out if a.s == '\u20d7']:  # vector arrow: goes onto the letters below it
        below = [a for a in out if a is not v and a.x0 - 2 < v.cx < a.x1 + 2 and 0 < a.base - v.base < 1.3 * a.size and re.search(r'\w$', a.s)]
        out.remove(v)
        if below:
            min(below, key=lambda a: a.base - v.base).s += v.s
        else:
            source[v.s] -= 1
    for a in out:
        if a.s in ('∑', '∏', '∫') and a.size > 13:  # big operators hang below the line: put them on it
            half = 0.6 * a.size
            a.base, a.size = a.base - 0.24 * a.size, a.size * 0.6875
            a.top, a.bot = a.base - AXIS * a.size - half, a.base - AXIS * a.size + half
    return out, pieces, source, icons


def delimiters(pieces):
    """⎛⎜⎝ stacked at one x are one tall bracket."""
    out, rest = [], sorted(pieces, key=lambda p: (round(p[1]), p[3]))
    used = [False] * len(rest)
    for i, p in enumerate(rest):
        if used[i]:
            continue
        group = [p]
        used[i] = True
        for j in range(i + 1, len(rest)):
            q = rest[j]
            if used[j] or abs(q[1] - p[1]) > 1.5:
                continue
            if 0 <= q[3] - group[-1][3] < 1.25 * q[4] and not (group[-1][0] in '⎝⎠⎣⎦⎩⎭' and q[0] in '⎛⎞⎡⎤⎧⎫'):
                group.append(q)
                used[j] = True
        named = next((g for g in group if g[0] != '⎪'), None)
        if not named:
            continue
        s = OPEN.get(named[0]) or CLOSE[named[0]]
        size = p[4]
        top, bot = group[0][3] - 0.8 * size, group[-1][3] + 0.2 * size
        a = Atom(s, min(g[1] for g in group), max(g[2] for g in group), (top + bot) / 2 + AXIS * size, size, top, bot, kind='open' if s in '([{' else 'close')
        out.append(a)
    return out


def rules(page):
    """Horizontal bars and roots (rising stroke that turns into a bar) among the drawings."""
    bars, roots, segs = [], [], []
    for d in page.get_drawings():
        for it in d['items']:
            if it[0] == 'l':
                a, b = it[1], it[2]
                segs.append((a.x, a.y, b.x, b.y))
            elif it[0] == 're' and it[1].height < 1.2 and it[1].width > 2:
                r = it[1]
                segs.append((r.x0, (r.y0 + r.y1) / 2, r.x1, (r.y0 + r.y1) / 2))
    flat = [(min(s[0], s[2]), max(s[0], s[2]), (s[1] + s[3]) / 2) for s in segs if abs(s[1] - s[3]) < 0.3 and 2 < abs(s[0] - s[2]) < 420]
    rising = []
    for x0, y0, x1, y1 in segs:
        if x0 > x1:
            x0, y0, x1, y1 = x1, y1, x0, y0
        if y0 - y1 > 3 and 0.5 < x1 - x0 < 9 and (y0 - y1) > 1.3 * (x1 - x0):
            rising.append((x0, y0, x1, y1))
    seen = []
    for x0, x1, y in sorted(flat):
        if any(abs(q[0] - x0) < 1.2 and abs(q[1] - x1) < 1.2 and abs(q[2] - y) < 1.2 for q in seen[-40:]):
            continue
        seen.append((x0, x1, y))
        tick = next((r for r in rising if abs(r[2] - x0) < 0.8 and abs(r[3] - y) < 0.8), None)
        if tick:
            hook = [s for s in segs if abs(max(s[0], s[2]) - tick[0]) < 1.2 and abs(max(s[1], s[3]) - tick[1]) < 1.2 and min(s[0], s[2]) > tick[0] - 6]
            left = min([min(s[0], s[2]) for s in hook], default=tick[0]) - 1.4
            roots.append((x0, x1, y, tick[1], left))
        else:
            head = any(0.3 < abs(s[1] - s[3]) < 4 and abs(s[0] - s[2]) < 7 and min(abs(s[0] - x1), abs(s[2] - x1)) < 1.5 and min(abs(s[1] - y), abs(s[3] - y)) < 1.5 for s in segs)
            bars.append((x0, x1, y, head))
    return bars, roots, uprights(segs, flat)


def uprights(segs, flat):
    """Pairs of equal vertical strokes: determinants and tall absolute values (not table rules)."""
    out = []
    lines = sorted({(round(s[0], 1), round(min(s[1], s[3]), 1), round(max(s[1], s[3]), 1)) for s in segs if abs(s[0] - s[2]) < 0.3 and 18 < abs(s[1] - s[3]) < 150})
    for i, (x, y0, y1) in enumerate(lines):
        mate = next((q for q in lines[i + 1:] if q[0] - x > 6 and abs(q[1] - y0) < 1.5 and abs(q[2] - y1) < 1.5), None)
        if mate and mate[0] - x < 260 and not any(f[0] < x + 0.3 and f[1] > x + 4 and y0 - 2 < f[2] < y1 + 2 for f in flat):
            out.append((x, mate[0], y0, y1))
    return out


def attach(atoms):
    """Hangs indices, powers and limits on their bigger neighbours, smallest size first."""
    atoms = sorted(atoms, key=lambda a: a.x0)
    while True:
        done = True
        for size in sorted({round(a.size, 1) for a in atoms}):
            small = [a for a in atoms if abs(a.size - size) < 0.35 and a.kind != 'fixed']
            big = [a for a in atoms if 1.12 * size < a.size < 2.3 * size or a.kind in ('open', 'close', 'box') and a.size > 1.12 * size]
            if not small or not big:
                continue
            runs = []
            for a in small:
                r = next((r for r in runs if abs(r[-1].base - a.base) < 0.8 and -3 < a.x0 - max(q.end for q in r) < 0.55 * size), None)
                r.append(a) if r else runs.append([a])
            for r in runs:
                x0, x1, base = r[0].x0, max(a.x1 for a in r), r[0].base
                best, how = None, None
                for h in big:
                    dy, em = h.base - base, h.size
                    tall = h.kind in ('open', 'close', 'box')
                    if h.s in LIMITS and h.x0 - 3 < (x0 + x1) / 2 < h.x1 + 3 and 0.45 * em < abs(dy) < 1.7 * em:
                        score, side = abs(dy) * 0.1, 'sup' if dy > 0 else 'sub'
                    elif h.kind != 'open' and not NO_INDEX.search(h.s) and -0.32 * em < x0 - h.x1 < 0.42 * em:
                        up = (h.base - h.top) + 0.25 * em if tall or h.s == '∫' else 0.85 * em
                        down = (h.bot - h.base) + 0.35 * em if tall or h.s == '∫' else (0.85 if any(a.sup for a in r) else 0.6) * em
                        if h.s == '∫':
                            up = down = 1.7 * em
                        if not (-down < dy < up) or -0.04 * em < dy < 0.12 * em:
                            continue
                        score, side = abs(x0 - h.x1) + (0 if tall else abs(abs(dy) - (0.4 if dy > 0 else 0.25) * em)), 'sup' if dy > 0 else 'sub'
                    else:
                        continue
                    if best is None or score < best[0]:
                        best, how = (score, h), side
                if best:
                    h = best[1]
                    text = join(r)
                    if h.s not in LIMITS or h.s == '∫':
                        h.end = max(h.end, max(a.end for a in r))
                    setattr(h, how, (getattr(h, how) + ' ' + text).strip())
                    ids = {id(a) for a in r}
                    atoms = [a for a in atoms if id(a) not in ids]
                    done = False
            if not done:
                break
        if done:
            return atoms


def rows_of(atoms, tol=2.3):
    rows = []
    for a in sorted(atoms, key=lambda a: a.base):
        if rows and a.base - rows[-1][-1].base < tol:
            rows[-1].append(a)
        else:
            rows.append([a])
    return [sorted(r, key=lambda a: a.x0) for r in rows]


def join(row):
    out, prev = '', None
    for a in row:
        t = a.text
        if prev is not None:
            gap = a.x0 - prev.end
            if prev.kind == 'open' or a.kind == 'close':
                pass
            elif a.sp or gap > 0.24 * max(a.size, prev.size) or a.s in LIMITS and len(a.s) > 1 or prev.s in LIMITS and (prev.sub or prev.sup or len(prev.s) > 1):
                out += ' '
            elif a.kind == 'box' and re.match(r'\(\d+/\d+\)$', t) and re.search(r'(^|[^\w.,₀-₉])\d+$', out):
                t = ' ' + t[1:-1]  # mixed number: 2 1/3, not a product
        out += t
        prev = a
    out = re.sub(r'\(\(([^()]+/[^()]+)\)\)', r'(\1)', out)  # brackets around a fraction once, not twice
    return re.sub(r'\s+', ' ', out).strip()


def linear(atoms, stats):
    rows = rows_of(attach(atoms))
    if len(rows) > 1:
        stats['multi-row part'] += 1
    return ' ; '.join(join(r) for r in rows)


def side(atoms, x0, x1, y, up):
    """Content standing on (or hanging under) a bar, grown by vertical overlap."""
    inside = [a for a in atoms if not (a.s in ('∑', '∏', '∫') and x1 - x0 < 12) and x0 - 1.6 < a.cx < x1 + 1.6 and a.x0 > x0 - 3.5 and a.x1 < x1 + 3.5]
    dist = (lambda a: y - a.bot) if up else (lambda a: a.top - y)
    near = [a for a in inside if -0.35 * a.size < dist(a) < 0.62 * a.size and ((a.base < y + 0.5) if up else (a.base > y + 0.3 * a.size))]
    if not near:
        return []
    got = {id(a): a for a in near}
    grown = True
    while grown:
        grown = False
        lo, hi = min(a.top for a in got.values()), max(a.bot for a in got.values())
        for a in inside:
            if id(a) in got or ((a.bot > y + 0.35 * a.size) if up else (a.top < y - 0.35 * a.size)):
                continue
            if a.bot > lo + 0.8 and a.top < hi - 0.8:
                got[id(a)] = a
                grown = True
    return list(got.values())


def rebuild(page, stats):
    atoms, pieces, source, icons = glyphs(page)
    tall = delimiters(pieces)
    atoms += tall
    bars, roots, strokes = rules(page)
    taken = set()
    for x0, x1, y0, y1 in strokes:
        body = [a for a in atoms if x0 < a.cx < x1 and y0 - 2 < a.base < y1 + 3]
        close = body and min(a.x0 for a in body) - x0 < 7 and x1 - max(a.x1 for a in body) < 8
        if x0 in taken or not close or max(a.base for a in body) - min(a.base for a in body) < 9:
            continue
        taken.add(x1)
        size = max(a.size for a in body)
        for x, kind in ((x0, 'open'), (x1, 'close')):
            tall.append(Atom('|', x - 0.5, x + 0.5, (y0 + y1) / 2 + AXIS * size, size, y0, y1, kind=kind))
        atoms += tall[-2:]
        stats['determinant or tall modulus'] += 1
    # one step per bar, root or bracket pair, the narrowest (innermost) first
    steps = [(b[1] - b[0], 'bar', b) for b in bars] + [(r[1] - r[0], 'root', r) for r in roots]
    closers = [a for a in tall if a.kind == 'close']
    for o in sorted((a for a in tall if a.kind == 'open'), key=lambda a: -a.x0):
        mate = next((c for c in sorted(closers, key=lambda c: c.x0) if c.x0 > o.x0 and (c.s == '|') == (o.s == '|') and abs(c.top - o.top) < 4 and abs(c.bot - o.bot) < 4), None)
        if mate:
            closers.remove(mate)
        steps.append((mate.x1 - o.x0 if mate else 1000 - o.x0 / 1000, 'pair', (o, mate)))

    def replace(old, new):
        ids = {id(a) for a in old}
        atoms[:] = [a for a in atoms if id(a) not in ids] + [new]

    for _, kind, data in sorted(steps, key=lambda s: s[0]):
        if kind == 'bar':
            x0, x1, y, arrow = data
            num, den = side(atoms, x0, x1, y, True), side(atoms, x0, x1, y, False)
            span = lambda g: (min(a.x0 for a in g), max(a.x1 for a in g))
            width = x1 - x0
            if num and den and min((y - a.bot) / a.size for a in num) < 0.36:
                (a0, a1), (b0, b1) = span(num), span(den)
                size = max(a.size for a in num + den)
                centred = abs((a0 + a1) - (x0 + x1)) / 2 < 0.3 * size + 0.04 * width and abs((b0 + b1) - (x0 + x1)) / 2 < 0.3 * size + 0.04 * width
                if centred and width - max(a1 - a0, b1 - b0) < 0.75 * size:
                    top, bot = min(a.top for a in num), max(a.bot for a in den)
                    s = f'({wrap(linear(num, stats))}/{wrap(linear(den, stats))})'
                    main = min(size, Counter(round(a.size, 1) for a in num + den).most_common(1)[0][0] if size < 9 else size)
                    replace(num + den, Atom(s, x0, x1, y + AXIS * main, main, top, bot, kind='box'))
                    stats['fraction'] += 1
                    continue
                stats['bar between rows, not a fraction'] += 1
            if den:
                den = [a for a in den if a.s not in '.,;' or a.x1 <= x1]
                (b0, b1) = span(den) if den else (0, 0)
                gap = min((a.top for a in den), default=99) - y
                if abs(b0 - x0) < 2.2 and abs(b1 - x1) < 2.2 and width < 60 and all(re.fullmatch(r"[A-Za-z0-9′,()+\-−/ ]+", a.s) for a in den) and gap < 0.45 * den[0].size:
                    s, a = linear(den, stats), den[0]
                    s = s + '\u20d7' if arrow else s + '\u0305' if len(s) == 1 else f'overline({s})'
                    replace(den, Atom(s, x0, x1, a.base, max(q.size for q in den), y, max(q.bot for q in den), font=a.font, kind='box'))
                    stats['overline'] += 1
        elif kind == 'root':
            x0, x1, y, bottom, left = data
            body = [a for a in atoms if x0 - 2 < a.cx < x1 + 1 and a.top > y - 0.45 * a.size and a.base < bottom + 2.5 and a.base > y]
            if not body:
                stats['empty root'] += 1
                continue
            size = max(a.size for a in body)
            idx, edge = [], x0 + 1.5
            for a in sorted((a for a in atoms if a.size < 0.86 * size and a.base < bottom - 0.25 * size and a.base > y - 0.5 * size and a not in body), key=lambda a: -a.x1):
                if a.x1 <= edge and (idx or a.x1 > left + 0.6) and edge - a.x1 < (6 if not idx else 1.6):
                    idx.append(a)
                    edge = a.x0 + 0.8
            rows = rows_of(attach(body))
            s = '√' + wrap(' ; '.join(join(r) for r in rows))
            if idx:
                i = linear(idx, stats)
                s = (i.translate(SUP) if re.fullmatch(r'[0-9n]+', i) else f'^({i})') + s
                stats['root index'] += 1
            base = rows[0][0].base
            replace(body + idx, Atom(s, min([left] + [a.x0 for a in idx]), x1, base, size, y - 1, max(bottom, max(a.bot for a in body)), kind='box'))
            stats['root'] += 1
        else:
            o, mate = data
            if o not in atoms:
                continue
            inner = [a for a in atoms if a is not o and a is not mate and (a.cx > o.x1 if o.s == '|' else a.x0 > o.x0 + 1) and o.top - 2 < a.base - 0.25 * a.size < o.bot + 2 and a.top > o.top - 6 and a.bot < o.bot + 6 and (a.x1 < mate.x0 + 3 or a.size < 0.8 * o.size and a.x0 < mate.x0 + 1.5 if mate else True)]
            kept = attach(inner)
            gone = {id(a) for a in inner} - {id(a) for a in kept}
            atoms[:] = [a for a in atoms if id(a) not in gone]  # folded into their hosts
            rows = rows_of(kept) if mate else None
            if mate and len(rows) == 1:
                for d in (o, mate):
                    d.base = rows[0][0].base
                stats['tall brackets'] += 1
                continue
            if not mate:  # a system: rows start right after the brace, text at mid-height is outside
                rows, mid = [], (o.top + o.bot) / 2 + AXIS * o.size
                for r in rows_of(kept):
                    line, edge = [], o.x1
                    for a in r:
                        if a.x0 - edge > (1.4 if not line else 2.6) * a.size:
                            break
                        line.append(a)
                        edge = a.end
                    if line:
                        rows.append(line)
                off = [r for r in rows if abs(r[0].base - mid) > 3]
                if len(off) >= 2 and len(off) % 2 == 0 and len(rows) > len(off):
                    right = max(r[-1].x1 for r in off)
                    if len(off) == 2 and off[1][0].base - off[0][0].base < 2.1 * o.size:
                        rows = off
                    else:
                        rows = [r if r in off else [a for a in r if a.x1 < right + 4] for r in rows]
                        rows = [r for r in rows if r]
                if len(rows) < 2:
                    if rows:
                        o.base = rows[0][0].base
                    stats['single bracket'] += 1
                    continue
            if not rows:
                continue
            used = [a for r in rows for a in r]
            stats['system or matrix'] += 1
            body = ' ; '.join(join(r) for r in rows)
            end = mate.s if mate else {'{': '}', '[': ']', '(': ')'}[o.s]
            if not mate:
                source_extra[end] += 1
            replace(used + [o] + ([mate] if mate else []), Atom(f'{o.s}{body}{end}', o.x0, mate.x1 if mate else max(a.x1 for a in used), (o.top + o.bot) / 2 + AXIS * o.size, o.size, o.top, o.bot, kind='box'))
    atoms = attach(atoms)
    # a bracket or fraction may sit a little off the line: snap it to the neighbour's baseline
    plain = [a for a in atoms if a.kind == '']
    for a in atoms:
        if a.kind:
            near = [p for p in plain if abs(p.base - a.base) < 0.35 * a.size and min(abs(p.x0 - a.x1), abs(a.x0 - p.x1)) < 3 * a.size and p.size > 0.8 * a.size]
            if near:
                a.base = min(near, key=lambda p: min(abs(p.x0 - a.x1), abs(a.x0 - p.x1))).base
    items = []
    for row in rows_of(atoms, 1.9):
        base = Counter(round(a.base, 1) for a in row).most_common(1)[0][0]
        seg = [row[0]]
        for a in row[1:]:
            if a.x0 - seg[-1].end > 0.9 * a.size:
                items.append((seg, base))
                seg = []
            seg.append(a)
        items.append((seg, base))
    return [{'str': join(s), 'x': round(s[0].x0, 1), 'y': b, 'w': round(max(a.end for a in s) - s[0].x0, 1), 'size': round(max(a.size for a in s), 1)} for s, b in items if join(s)], source, icons


source_extra = Counter()


def flat(s):
    """Characters of a text with our own notation undone, to compare with the page."""
    back = {b: chr(a) for t in (SUP, SUB) for a, b in t.items() if chr(a) != '-'}
    return Counter(c for c in s.translate(back).replace('overline', '').replace('-', '−').replace('\u0305', '').replace('\u20d7', '') if c.strip() and c not in '()/√^_;[]{} ')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--input', required=True)
    ap.add_argument('--out')
    ap.add_argument('--pages', help='PDF page numbers from 1, comma separated')
    ap.add_argument('--show', action='store_true')
    ap.add_argument('--lang', choices=['ru', 'ro'], default='ru')
    args = ap.parse_args()
    global LANG
    LANG = args.lang
    doc, stats, lost, pages = pymupdf.open(args.input), Counter(), Counter(), []
    wanted = [int(p) for p in args.pages.split(',')] if args.pages else range(1, len(doc) + 1)
    for n in wanted:
        page = doc[n - 1]
        items, source, icons = rebuild(page, stats)
        stats['icons skipped'] += icons
        want = flat(''.join(c * k for c, k in source.items()))
        have = flat(' '.join(i['str'] for i in items))
        for c, k in (want - have).items():
            lost[c] += k
            stats['lost'] += k
        for c, k in (have - want).items():
            stats['extra'] += k
        pages.append({'page': n, 'width': page.rect.width, 'height': page.rect.height, 'items': items})
        if args.show:
            print(f'===== page {n}')
            for y in sorted({i['y'] for i in items}):
                print('   '.join(i['str'] for i in sorted(items, key=lambda i: i['x']) if i['y'] == y))
    if args.out:
        json.dump({'pages': pages}, open(args.out, 'w', encoding='utf-8'), ensure_ascii=False)
    print(args.input, json.dumps(dict(stats), ensure_ascii=False), 'lost:', dict(lost.most_common(12)), file=sys.stderr)


if __name__ == '__main__':
    main()
