import unittest
from pipeline import load_cases, evaluate, features


class ResearchTest(unittest.TestCase):
    def test_fixture_coverage(self):
        rows, digest = load_cases()
        self.assertEqual({r['case'] for r in rows}, {f'D{i:02}' for i in range(1, 9)})
        self.assertEqual(len(rows), 16)
        self.assertEqual(len(digest), 64)
        self.assertEqual(len({r['group'] for r in rows if r['case'] in ('D01', 'D02', 'D03')}), 1)

    def test_features(self):
        self.assertEqual(features([['user', 'Hi'], ['assistant', 'Why?']]), [1, 1, 4, 1, 4, 1])

    def test_baseline(self):
        rows, digest = load_cases()
        a = evaluate(rows, digest)
        self.assertEqual(a, evaluate(rows, digest))
        self.assertEqual(a['source'], 'synthetic_fixture')
        for fold in a['folds']:
            self.assertFalse(set(fold['train_groups']) & set(fold['test_groups']))
        for result in a['models'].values():
            self.assertEqual(len(result['predictions']), len(rows))
            self.assertTrue(0 <= result['balanced_accuracy'] <= 1)
        self.assertEqual(sum(a['output_labels'].values()), len(rows))


if __name__ == '__main__':
    unittest.main()
