import copy
import json
import tempfile
import unittest
from pathlib import Path
from scripts.prepare_v2_snapshot import prepare


class MigrationTests(unittest.TestCase):
    def test_archives_unverified_amounts_without_losing_concurrent_new_rows(self):
        verified={'tx':'safe','dex':'DeDust','pool':'old','priceSource':'dedust_pool_event'}
        unverified={'tx':'old','dex':'DeDust','pool':'old'}
        newest={'tx':'newest','dex':'STON.fi','pool':'primary'}
        snapshot={'updated':300,'trades':{'asOf':300,'since':100,'rows':[verified,unverified,newest]},'errors':[]}
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder)
            prepare(root,snapshot)
            self.assertEqual(snapshot['trades']['rows'],[verified,newest])
            self.assertEqual(snapshot['updated'],300)
            self.assertEqual(json.loads((root/'data/legacy-unverified-dedust.json').read_text())['rows'],[unverified])
            before=copy.deepcopy(snapshot)
            prepare(root,snapshot)
            self.assertEqual(before,snapshot)

    def test_newer_crosscheck_is_never_replaced_by_release_seed(self):
        snapshot={'updated':300,'pools':{'crosscheck':{'checkedAt':300},'rows':[{'proof':'new'}]}}
        with tempfile.TemporaryDirectory() as folder:
            root=Path(folder);(root/'data').mkdir()
            (root/'data/pool-crosscheck.json').write_text(json.dumps({'checkedAt':200}))
            before=copy.deepcopy(snapshot)
            prepare(root,snapshot)
            self.assertEqual(before,snapshot)
