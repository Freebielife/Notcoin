"""Busy pools cannot prevent independent pools or publication of verified pages."""
import unittest
from unittest.mock import patch
import trades
from scripts import request_budget


class BudgetTests(unittest.TestCase):
    def test_nested_budget_never_extends_outer_deadline(self):
        with patch.object(request_budget.time,'monotonic',side_effect=[0,5,6]):
            with request_budget.budget(10):
                with request_budget.budget(90):
                    self.assertEqual(request_budget.remaining(20),4)

    def test_retry_does_not_sleep_beyond_deadline(self):
        with patch.object(request_budget.time,'monotonic',side_effect=[0,9]), patch.object(request_budget.time,'sleep') as sleep:
            with request_budget.budget(10):
                with self.assertRaises(TimeoutError):request_budget.pause(2)
        sleep.assert_not_called()

    def test_page_limit_retains_verified_page_and_marks_partial_coverage(self):
        event={'timestamp':150,'in_progress':False}
        row={'tx':'a','time':150}
        with patch.object(trades,'fetch',return_value={'events':[event],'next_from':10}), \
             patch.object(trades,'swap_rows',return_value=iter([row])),patch.object(trades,'pause'):
            rows,since=trades.collect_pool('pool',100,200,1)
        self.assertEqual(rows,{'a':row})
        self.assertEqual(since,151)

    def test_unverified_page_does_not_partially_advance_coverage(self):
        events=[{'timestamp':150,'in_progress':False},{'timestamp':140,'in_progress':False}]
        with patch.object(trades,'fetch',return_value={'events':events,'next_from':10}), \
             patch.object(trades,'swap_rows',side_effect=[[{'tx':'a'}],ValueError('wrong token')]):
            with self.assertRaises(ValueError):trades.collect_pool('pool',100,200,1)

    def test_full_outage_keeps_previous_rows_and_timestamp(self):
        with patch.object(trades,'collect_pool',side_effect=OSError('offline')):
            with self.assertRaises(RuntimeError):trades.collect({'asOf':150,'since':100,'rows':[]},1,200)
