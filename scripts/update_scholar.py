"""Update the Google Scholar metrics (citations, h-index, i10-index) in _data/scholar.yml,
which the home page shows in every language.

Reads the public Scholar profile and rewrites the numbers in that file.
Run by .github/workflows/scholar.yml; can also be run by hand: python3 scripts/update_scholar.py
"""
import re
import sys
import time
import urllib.request
from pathlib import Path

PROFILE = "https://scholar.google.com/citations?user=KkHCEkEAAAAJ&hl=en"
DATA = Path(__file__).resolve().parent.parent / "_data" / "scholar.yml"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

def skip(reason):
    # Google often blocks GitHub's datacenter IPs (CAPTCHA / HTTP 429). That is not a bug in
    # the site, so warn and exit successfully instead of failing the workflow; the next
    # scheduled run will try again.
    print(f"::warning::Skipping Scholar update: {reason}")
    sys.exit(0)


def fetch():
    req = urllib.request.Request(PROFILE, headers={"User-Agent": UA, "Accept-Language": "en"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")


cells, reason = [], ""
for attempt in range(3):
    if attempt:
        time.sleep(30 * attempt)
    try:
        html = fetch()
    except Exception as e:
        reason = f"could not fetch profile ({e})"
        continue
    # The stats table has 6 cells: citations, h-index, i10-index × (all time, since year)
    cells = re.findall(r'<td class="gsc_rsb_std">(\d+)</td>', html)
    if len(cells) >= 6:
        break
    reason = "stats not found (Google probably served a CAPTCHA)"
if len(cells) < 6:
    skip(reason)
metrics = {"citations": cells[0], "h_index": cells[2], "i10_index": cells[4]}

page = DATA.read_text(encoding="utf-8")
for key, value in metrics.items():
    page, n = re.subn(rf"^{key}: \d+$", f"{key}: {value}", page, flags=re.M)
    if n == 0:
        sys.exit(f"No line for {key} found in _data/scholar.yml")
DATA.write_text(page, encoding="utf-8")
print("Scholar metrics:", metrics)
