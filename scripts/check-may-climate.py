"""Recompute paired weekly differences from NASA POWER daily maxima, 2001–2025."""
from pathlib import Path
from statistics import mean
import json
from urllib.request import urlopen

source = Path(__file__).with_name("may.mjs").read_text(encoding="utf-8")
for city, lat, lon, expected, years in [
    ("torrevieja",37.98,-0.68,"2,9",22),
    ("alicante",38.35,-0.48,"3,4",20),
    ("malaga",36.72,-4.42,"2,4",22),
]:
    url = f"https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M_MAX&community=RE&longitude={lon}&latitude={lat}&start=20010501&end=20250607&format=JSON"
    with urlopen(url, timeout=90) as response:
        daily = json.load(response)["properties"]["parameter"]["T2M_MAX"]

    def week(year, first):
        values = [daily[f"{year}05{day:02}"] for day in range(first,first+7)]
        assert all(-10 < v < 60 for v in values)
        return mean(values)

    diffs = [week(y,25)-week(y,1) for y in range(2001,2026)]
    print(city, mean(diffs), sum(v>0 for v in diffs))
    assert f"{mean(diffs):.1f}".replace(".",",")==expected and sum(v>0 for v in diffs)==years
    assert f'["{city}", "{expected}", {years},' in source
