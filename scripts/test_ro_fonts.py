"""python scripts/test_ro_fonts.py"""
import unittest

from ro_fonts import fix


class Fonts(unittest.TestCase):
    def test_same_sign_differs_by_font(self):
        self.assertEqual(fix('Mul\\imea [i complet=ri', '$Pragmatica_Bold'), 'Mulțimea și completări')
        self.assertEqual(fix('structuri =i epoca modern[', 'ABCDEF+ArtsansC-Italic'), 'structuri și epoca modernă')
        self.assertEqual(fix('Rãzboiul naþional', 'FuturaMdBTROMARBold'), 'Războiul național')

    def test_good_fonts_keep_formulas(self):
        self.assertEqual(fix('x=[a|b]', 'TimesNewRoman'), 'x=[a|b]')

    def test_cut_mark_and_cedilla(self):
        self.assertEqual(fix('Europa [...] modern[', 'ArtsansC-Italic'), 'Europa [...] modernă')
        self.assertEqual(fix('Cunoştinţe'), 'Cunoștințe')


if __name__ == '__main__':
    unittest.main()
