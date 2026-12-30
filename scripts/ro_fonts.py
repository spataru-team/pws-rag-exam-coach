"""Repairs Romanian letters in textbook PDFs whose fonts keep them in the places of other characters.

The Romanian editions mix good fonts with pre-Unicode ones: "Mul\\imea" is "Mulțimea" in a heading
font of the mathematics books, "epoca modern[" is "epoca modernă" in the history book. The same
sign stands for different letters in different fonts ("[" is ș in one, ă in the other), so the
table is chosen by font name. Everything also gets comma-below ș and ț instead of the cedilla forms.

  python scripts/ro_fonts.py --input book.pdf --out items.json   (books without formulas; then
  npx tsx scripts/ingest-pdf.ts --items items.json ...; math_layout.py --lang ro uses it for the rest)
"""
import argparse
import json
import re

import pymupdf

_COMMON = {'\\': 'ț', '|': 'Ț', '`': 'â', '~': 'Â'}
MATH_HEADINGS = {**_COMMON, '=': 'ă', '+': 'Ă', '[': 'ș', '{': 'Ș', ']': 'î', '}': 'Î'}
HISTORY_HEADINGS = {**_COMMON, '[': 'ă', '{': 'Ă', '=': 'ș', '+': 'Ș', ']': 'î', '}': 'Î'}
OLD_TIMES = {'=': 'ă', '[': 'ș', ']': 'ț', '\\': 'î', '`': 'â'}
LATIN1 = {'ã': 'ă', 'Ã': 'Ă', 'º': 'ș', 'ª': 'Ș', 'þ': 'ț', 'Þ': 'Ț', 'ð': 'ș', 'Ð': 'Ș'}
FONTS = [
    (re.compile(r'^[$!](Pragmatica|Futuris|AdverGothic|Polo|DailyB)|^AdBetinaScript'), MATH_HEADINGS),
    (re.compile(r'^(ArtsansC|CharterBoldItalic|HelveticaCondensed)'), HISTORY_HEADINGS),
    (re.compile(r'^TimesNRMold'), OLD_TIMES),
    (re.compile(r'ROMAR'), LATIN1),
]
CEDILLA = str.maketrans('şţŞŢ', 'șțȘȚ')


def table(font):
    name = font.split('+')[-1]
    return next((t for rx, t in FONTS if rx.search(name)), {})


def fix(text, font=''):
    t = table(font)
    if t and '[...]' in text:
        return '[...]'.join(fix(part, font) for part in text.split('[...]'))
    return (''.join(t.get(c, c) for c in text) if t else text).translate(CEDILLA)


def pages(path):
    """Every piece of text of the book, repaired, in the form `ingest-pdf --items` reads."""
    for n, page in enumerate(pymupdf.open(path), 1):
        items = []
        for block in page.get_text('dict', flags=pymupdf.TEXT_PRESERVE_WHITESPACE)['blocks']:
            for line in block.get('lines', []):
                if abs(line['dir'][1]) > 0.01:
                    continue  # rotated marginal labels
                last = None
                for s in line['spans']:
                    text = fix(s['text'], s['font'])
                    if re.search(r'[\x00-\x08\x0e-\x1f]', text):
                        continue  # an ornament font without readable letters
                    (x, y), end = s['origin'], s['bbox'][2]
                    # one word in two fonts ("via" + "ță"): the next piece starts where the last one ended
                    if last and abs(last['y'] - y) < 0.5 and -1 < x - last['x'] - last['w'] < 0.15 * s['size']:
                        last['str'] += text
                        last['w'] = end - last['x']
                    else:
                        last = {'str': text, 'x': x, 'y': y, 'w': end - x, 'size': s['size']}
                        items.append(last)
        items = [i for i in items if i['str'].strip()]
        yield {'page': n, 'width': page.rect.width, 'height': page.rect.height, 'items': items}


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--input', required=True)
    ap.add_argument('--out', required=True)
    a = ap.parse_args()
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump({'pages': list(pages(a.input))}, f, ensure_ascii=False)
