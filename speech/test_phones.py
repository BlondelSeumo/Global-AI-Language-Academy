import unittest
from phones import align
class Alignment(unittest.TestCase):
    def test_match(self): self.assertEqual(align(['a'],['a'])[0]['status'],'match')
    def test_substitution(self): self.assertEqual(align(['a'],['b'])[0]['status'],'different')
    def test_missing(self): self.assertEqual(align(['a'],[])[0]['status'],'missing')
    def test_extra(self): self.assertEqual(align([],['a'])[0]['status'],'extra')
if __name__=='__main__': unittest.main()
