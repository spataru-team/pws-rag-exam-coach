"""python scripts/test_math_layout.py — draws small formulas into a PDF and reads them back."""
import unittest
from collections import Counter

import pymupdf

from math_layout import rebuild


def read(draw):
    page = pymupdf.open().new_page()
    draw(page)
    items, _, _ = rebuild(page, Counter())
    return [i['str'].replace(' ', '') for i in items]  # spacing depends on the test font


def put(page, x, y, s, size=11):
    page.insert_text((x, y), s, fontsize=size, fontname='tiro')


class Layout(unittest.TestCase):
    def test_fraction_keeps_its_numbers(self):
        def cone(p):
            put(p, 100, 100, 'V=')
            put(p, 116, 94, '1')
            p.draw_line((115.5, 97.2), (122, 97.2), width=0.5)
            put(p, 116, 107, '3')
            put(p, 123, 100, 'AH')
        self.assertEqual(read(cone), ['V=(1/3)AH'])

    def test_power_and_index(self):
        def f(p):
            put(p, 100, 100, 'x')
            put(p, 105.8, 95.5, '2', 6)
            put(p, 112, 100, 'a')
            put(p, 117.2, 102.5, 'n', 6)
        self.assertEqual(''.join(read(f)), 'x²a_n')

    def test_power_of_a_modulus_belongs_to_the_modulus(self):
        def f(p):
            put(p, 100, 100, '|a|')
            put(p, 109.6, 95.5, 'k', 6)
        self.assertEqual(read(f), ['|a|^k'])

    def test_root(self):
        def f(p):
            p.draw_line((100, 98), (102, 101.5), width=0.9)
            p.draw_line((102, 101.5), (105, 90), width=0.5)
            p.draw_line((105, 90), (127, 90), width=0.5)
            put(p, 106, 100, 'x+1')
            put(p, 129, 100, '=2')
        self.assertEqual(read(f), ['√(x+1)=2'])

    def test_table_rule_is_not_a_fraction(self):
        def f(p):
            put(p, 118, 94, 'x')
            p.draw_line((100, 97), (142, 97), width=0.5)
            put(p, 118, 107, 'y')
        self.assertEqual(read(f), ['x', 'y'])


if __name__ == '__main__':
    unittest.main()
