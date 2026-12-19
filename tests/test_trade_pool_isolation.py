import unittest
from unittest.mock import patch
import trades

class PoolIsolationTests(unittest.TestCase):
    def test_bad_pool_cannot_block_fresh_primary_or_erase_prior_proof(self):
        old={"tx":"old", "time":100, "lt":"1", "pool":"bad"}
        fresh={"tx":"new", "time":200, "lt":"2", "pool":"good"}
        previous={"asOf":150, "since":1, "coveredPools":{"bad":1,"good":1},"rows":[old]}
        def collect(pool,*args):
            if pool=="bad":raise ValueError("Unverified DeDust swap")
            return {"new":fresh},1
        with patch.dict(trades.POOLS,{"good":("stonfi","STON.fi"),"bad":("dedust","DeDust")},clear=True), patch.object(trades,"PRIMARY","good"), patch.object(trades,"collect_pool",side_effect=collect):
            result=trades.collect(previous,1,200)
        self.assertEqual(result["asOf"],200)
        self.assertIn(old,result["rows"])
        self.assertIn(fresh,result["rows"])
        self.assertEqual(result["failed"],["bad"])
        self.assertFalse(result["complete"])
        self.assertEqual(result["poolAsOf"]["bad"],150)
    def test_total_outage_does_not_advance_freshness(self):
        with patch.object(trades,"collect_pool",side_effect=OSError("offline")):
            with self.assertRaises(RuntimeError):trades.collect({"asOf":150,"since":1,"rows":[]},1,200)
