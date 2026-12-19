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

class PoolEventAmountsTests(unittest.TestCase):
    def trace(self, pool, wallet):
        return {"transaction": {"account": {"address": pool}, "success": True,
            "hash": "a"*64, "out_msgs": [{"decoded_op_name": "dedust_swap", "op_code": "0x9c610de3",
            "decoded_body": {"asset_in": {"sum_type": "Native"},
            "asset_out": {"sum_type": "Jetton", "jetton": {"workchain_id": 0, "address": trades.MASTER_RAW.split(":")[1]}},
            "amount_in": "357981159", "amount_out": "643159315469", "field4": {"sender_addr": wallet}}}]}, "children": []}
    def test_routed_summary_does_not_replace_actual_pool_amounts(self):
        pool = next(p for p,v in trades.POOLS.items() if v[0]=="dedust")
        wallet="0:"+"b"*64
        with patch.object(trades,"fetch",return_value=self.trace(trades.canonical_address(pool),wallet)):
            ton, proof, jetton=trades.dedust_ton_swap("c"*64,pool,"buy","681420200414",wallet)
        self.assertEqual((ton,jetton),("357981159","643159315469"))
        self.assertEqual(proof,"a"*64)
    def test_wrong_pool_or_sender_cannot_provide_price(self):
        pool = next(p for p,v in trades.POOLS.items() if v[0]=="dedust")
        for raw,wallet in [("0:"+"e"*64,"0:"+"b"*64),(trades.canonical_address(pool),"0:"+"d"*64)]:
            with patch.object(trades,"fetch",return_value=self.trace(raw,wallet)):
                with self.assertRaises(ValueError):trades.dedust_ton_swap("c"*64,pool,"buy","1","0:"+"b"*64)

class MarketCheckpointTests(unittest.TestCase):
    def test_primary_checkpoint_keeps_other_pool_proofs_and_clock(self):
        old={"tx":"old","time":100,"lt":"1","pool":"other"}
        fresh={"tx":"new","time":200,"lt":"2","pool":"primary"}
        previous={"asOf":150,"since":1,"coveredPools":{"primary":1,"other":1},"rows":[old]}
        with patch.dict(trades.POOLS,{"primary":("stonfi","STON.fi"),"other":("dedust","DeDust")},clear=True), patch.object(trades,"PRIMARY","primary"), patch.object(trades,"collect_pool",return_value=({"new":fresh},1)) as collect:
            result=trades.collect(previous,1,200,primary_only=True)
        self.assertEqual(collect.call_count,1)
        self.assertEqual(collect.call_args.args[0],"primary")
        self.assertEqual(result["poolAsOf"],{"primary":200,"other":150})
        self.assertIn(old,result["rows"])
        self.assertEqual(result["pendingPools"],["other"])
        self.assertFalse(result["complete"])
    def test_full_collection_resumes_each_pool_from_its_own_clock(self):
        previous={"asOf":200000,"since":1,"coveredPools":{"primary":1,"other":1},"poolAsOf":{"primary":200000,"other":100000},"rows":[]}
        with patch.dict(trades.POOLS,{"primary":("stonfi","STON.fi"),"other":("dedust","DeDust")},clear=True), patch.object(trades,"PRIMARY","primary"), patch.object(trades,"collect_pool",return_value=({},1)) as collect:
            result=trades.collect(previous,1,210000)
        starts={call.args[0]:call.args[1] for call in collect.call_args_list}
        self.assertEqual(starts["other"],100000-6*3600)
        self.assertEqual(result["pendingPools"],[])
        self.assertTrue(result["complete"])
