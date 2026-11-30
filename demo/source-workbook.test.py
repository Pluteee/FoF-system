"""Validate the authorized workbook snapshot without distributing the original XLSX."""
import json
from decimal import Decimal
from pathlib import Path

source = json.loads((Path(__file__).parent / "source-data.js").read_text().split("=", 1)[1].strip().rstrip(";"))
assert source["kind"] == "workbook"
assert source["version"] == "internal-20260710"
assert source["asOf"] == "2026-07-10"
expected = {"funds": {"count":34,"size":"200.941","request":"57.8795"},
            "deals": {"count":38,"round":"74.855","request":"14.388"}}
for kind, amounts in [("funds", ["size", "request"]), ("deals", ["round", "request"])]:
    rows = source[kind]
    assert len(rows) == source["controls"][kind]["count"]
    assert len(rows) == expected[kind]["count"]
    assert len({row["id"] for row in rows}) == len(rows)
    for row in rows:
        assert row["name"]
        assert row["row"] == int(row["id"][2:]) + 2
        assert row["sourceSheet"] == ("子基金" if kind == "funds" else "直投项目")
        if kind == "funds":
            assert row["manager"]
        else:
            assert row["summary"]
    for field in amounts:
        assert sum(Decimal(str(row[field])) for row in rows) == Decimal(str(source["controls"][kind][field]))
        assert Decimal(str(source["controls"][kind][field])) == Decimal(expected[kind][field])
        assert all(Decimal(str(row[field])) >= 0 for row in rows)
assert len({row["name"].removesuffix("（第二轮）") for row in source["deals"]}) == 37
assert "未标注单位" in source["unitStatus"]
print("Workbook snapshot date, source rows, IDs and four Excel control totals verified.")
