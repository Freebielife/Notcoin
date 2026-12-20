import copy
import json
import unittest
from pathlib import Path
from unittest.mock import patch
import swap_market as market

class MarketTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.seed=json.loads((Path(__file__).resolve().parents[1]/'data/swap-market-seed.json').read_text())

    def test_seed_is_real_consistent_and_newer_components_survive(self):
        result=market.apply_seed({},self.seed)
        self.assertEqual(result['stats']['trades_total'],result['stats']['trades_buy']+result['stats']['trades_sell'])
        newer=copy.deepcopy(result);newer['stats']['asOf']+=1
        self.assertEqual(market.apply_seed(newer,self.seed)['stats']['asOf'],newer['stats']['asOf'])

    def test_wrong_pool_or_ohlc_rejected(self):
        item=copy.deepcopy(self.seed['candles']['usd']['minute'])
        item['pool']=self.seed['token']
        with self.assertRaises(ValueError):market.candles(item,item['asOf'],60,21600)
        item=copy.deepcopy(self.seed['candles']['usd']['minute']);item['candles'][0]['high']=0
        with self.assertRaises(ValueError):market.candles(item,item['asOf'],60,21600)

    def test_partial_outage_retains_previous_candles_without_new_timestamp(self):
        previous=market.apply_seed({},self.seed);now=previous['asOf']+3600
        def request(path):
            if '/stats?' in path:return {'stats':self.seed['stats']}
            raise OSError('offline')
        with patch.object(market,'swap_request',side_effect=request):result=market.collect(previous,now)
        self.assertEqual(result['candles'],previous['candles'])
        self.assertEqual(result['recent'],previous['recent'])
        self.assertEqual(result['stats']['asOf'],now)
        self.assertEqual(len(result['failed']),7)

    def test_inconsistent_totals_rejected(self):
        value=copy.deepcopy(self.seed['stats']);value['trades_total']+=1
        with self.assertRaises(ValueError):market.stats({'stats':value},self.seed['asOf'])

    def test_zero_tvl_does_not_erase_last_positive_liquidity(self):
        import pools
        proof=json.loads((Path(__file__).resolve().parents[1]/'data/pool-crosscheck.json').read_text())
        result=pools.merge_swap({},proof)
        primary=next(r for r in result['rows'] if r['address']==market.PRIMARY)
        self.assertGreater(primary['liquidityUsd'],0)
        self.assertEqual(primary['liquidityAsOf'],proof['checkedAt'])
