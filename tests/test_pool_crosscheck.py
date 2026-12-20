"""Catalogue identity, pagination, stale proof retention and source conflicts."""
import copy
import unittest
from unittest.mock import patch
import pools

MASTER=pools.MASTER
ADDRESS='0:'+'1'*64
OTHER='0:'+'2'*64


def candidate(address=ADDRESS, tvl=12):
    return {'address':address,'protocol':'dedust_v2','pool':{'amm_type':'dedust_v2'},
            'tokens':[{'address':{'blockchain':'ton','address':MASTER},'metadata':{'symbol':'TOKEN'}},
                      {'address':{'blockchain':'ton','address':'native'},'metadata':{'symbol':'TON'}}],
            'pool_statistics':{'tvl_usd':tvl}}


def proof(rows):
    return {'checkedAt':200,'groups':[{'total_count':len(rows),'pools':rows}], 'top':[]}


class CrosscheckTests(unittest.TestCase):
    def test_same_pair_different_contracts_remain_distinct(self):
        result=pools.merge_swap({},proof([candidate(),candidate(OTHER)]))
        self.assertEqual(len(result['rows']),2)
        self.assertEqual(result['crosscheck']['catalogueCount'],2)

    def test_friendly_and_raw_address_merge_once(self):
        old={'asOf':100,'rows':[{'address':MASTER,'token':pools.NATIVE,'symbol':'TON',
             'dex':'DeDust','liquidityUsd':12,'asOf':100,'source':'DEX Screener'}]}
        result=pools.merge_swap(old,proof([candidate(pools.canonical_address(MASTER))]))
        self.assertEqual(len(result['rows']),1)
        self.assertEqual(result['rows'][0]['asOf'],100)
        self.assertEqual(result['rows'][0]['swapCheckedAt'],200)

    def test_zero_index_tvl_does_not_erase_verified_reserves(self):
        old={'rows':[{'address':ADDRESS,'token':pools.NATIVE,'symbol':'TON','dex':'DeDust',
             'liquidityUsd':12,'asOf':100,'source':'DEX Screener'}]}
        result=pools.merge_swap(old,proof([candidate(tvl=0)]))
        row=result['rows'][0]
        self.assertEqual((row['liquidityUsd'],row['asOf']),(12,100))
        self.assertTrue(row['indexDisagreement'])

    def test_wrong_chain_wrong_master_and_staking_are_excluded(self):
        a=candidate();a['tokens'][0]['address']['address']=OTHER
        b=candidate(OTHER);b['tokens'][0]['address']['blockchain']='ethereum'
        c=candidate();c['protocol']='jvault';c.pop('pool')
        self.assertEqual(pools.merge_swap({},proof([a,b,c]))['rows'],[])

    def test_missing_catalogue_page_cannot_claim_full_coverage(self):
        with patch.object(pools,'swap_request',side_effect=[
            [{'total_count':2,'pools':[candidate()]}], [{'total_count':2,'pools':[]}] ]):
            with self.assertRaises(ValueError):pools.swap_catalog(MASTER)

    def test_duplicate_pages_are_rejected(self):
        with patch.object(pools,'swap_request',return_value=[{'total_count':2,'pools':[candidate(),candidate()]}]):
            with self.assertRaises(ValueError):pools.swap_catalog(MASTER)

    def test_volume_outage_does_not_discard_valid_catalogue(self):
        with patch.object(pools,'swap_request',side_effect=[
            [{'total_count':1,'pools':[candidate()]}], OSError('offline')]):
            result=pools.swap_catalog(MASTER)
        self.assertEqual(len(result['groups'][0]['pools']),1)
        self.assertTrue(result['statsUnavailable'])

    def test_pair_queries_are_batched_and_missing_is_explicit(self):
        addresses=['0:'+f'{n:064x}' for n in range(61)]
        with patch.object(pools,'fetch',return_value={'pairs':[]}) as read:
            rows,failed=pools.by_address(MASTER,addresses)
        self.assertEqual(read.call_count,3)
        self.assertEqual(failed,addresses)
        self.assertEqual(rows,[])
