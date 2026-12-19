import copy
import json
import tempfile
import unittest
from pathlib import Path
from scripts.client_snapshot import write_client_snapshot

class ClientSnapshotTests(unittest.TestCase):
    def test_compact_payload_keeps_last_trade_and_does_not_modify_archive(self):
        original = {"schema": 1, "token": "test", "updated": 2000,
                    "trades": {"asOf": 2000, "since": 1, "rows": [
                        {"tx": str(i), "time": i, "wallet": "wallet"+str(i), "detail": "x"*1000}
                        for i in range(1, 5001)]},
                    "tradeHistory": {"complete": True, "byPool": {"p": {"complete": True, "since": 1}}}}
        before = copy.deepcopy(original)
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory); (root/"data").mkdir()
            view = write_client_snapshot(root, original)
            data = (root/"data/client-snapshot.json").read_bytes()
        self.assertLessEqual(len(data), 2_000_000)
        self.assertEqual(original, before)
        self.assertEqual(max(r["time"] for r in view["trades"]["rows"]), 5000)
        self.assertGreater(view["trades"]["since"], 1)
        self.assertFalse(view["tradeHistory"]["complete"])
        self.assertEqual(json.loads(data), view)
