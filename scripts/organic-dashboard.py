"""Render the private dashboard, optionally refreshing the existing GSC/GA4 properties read-only."""
import argparse
import csv
import json
import os
from collections import Counter
from datetime import date, datetime
from html import escape
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
HISTORY = DOCS / "organic-growth-snapshots"
GSC = "https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Awaleion.com/searchAnalytics/query"
GA = "https://analyticsdata.googleapis.com/v1beta/properties/567367375:runReport"
INSPECT = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect"
METRICS = [("impressions", "Impressions"), ("clicks", "Clicks"), ("ctr", "CTR"), ("position", "Avg. position"),
           ("sessions", "Google organic sessions"), ("leads", "Confirmed enquiry events"), ("conversion", "Enquiry session rate")]


def post(url, body, token):
    req = Request(url, json.dumps(body).encode(), {"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    try:
        with urlopen(req, timeout=45) as response:
            return json.load(response)
    except HTTPError as error:
        raise SystemExit(f"Google returned {error.code} on {urlsplit(url).hostname}. Verify existing read access and reporting availability. Snapshot was not saved.") from None


def baseline():
    with (DOCS / "search-page-map.csv").open() as src:
        pages = {r["Route"]: {"inspection": r["Google URL Inspection on 5 Dec 2026"]} for r in csv.DictReader(src) if r["Indexable"] == "True"}
    return {"start": "2026-12-05", "end": "2026-12-05", "inspectionDate": "2026-12-05", "indexed": 0, "total": {},
            "pages": pages, "notes": "Setup-day inspection. Search Console performance was processing. GA4’s displayed period ended 4 December. The setup QA enquiry is excluded from this baseline."}


def search_report(start, end, by_page, token):
    payload = {"startDate": start, "endDate": end, "type": "web", "dataState": "final", "rowLimit": 25000,
               "aggregationType": "byPage" if by_page else "byProperty", "dimensions": ["page"] if by_page else []}
    rows = post(GSC, payload, token).get("rows", [])
    result = {}
    for row in rows:
        if by_page:
            url = urlsplit(row["keys"][0])
            if url.netloc != "waleion.com" or url.query:
                continue
        key = url.path if by_page else "total"
        result[key] = {k: row[k] for k in ("impressions", "clicks", "position", "ctr")}
    return result


def ga_report(start, end, by_page, lead_only, token):
    def exact(field, value):
        return {"filter": {"fieldName": field, "stringFilter": {"matchType": "EXACT", "value": value}}}
    filters = [exact("sessionSourceMedium", "google / organic")]
    metrics = ["eventCount"] if lead_only else ["sessions", "sessionKeyEventRate:generate_lead"]
    if lead_only:
        filters.append(exact("eventName", "generate_lead"))
    payload = {"dateRanges": [{"startDate": start, "endDate": end}], "metrics": [{"name": m} for m in metrics],
               "dimensionFilter": {"andGroup": {"expressions": filters}}, "limit": "10000",
               "dimensions": [{"name": "landingPage"}] if by_page else []}
    data = post(GA, payload, token)
    result = {}
    for row in data.get("rows", []):
        key = row["dimensionValues"][0]["value"] if by_page else "total"
        values = row["metricValues"]
        result[key] = {"leads": int(values[0]["value"])} if lead_only else {
            "sessions": int(values[0]["value"]), "conversion": float(values[1]["value"]) if int(values[0]["value"]) else None}
    return result, bool(data.get("metadata", {}).get("subjectToThresholding"))


def refresh(args, token):
    with (DOCS / "organic-page-audit.csv").open() as src:
        pages = {row["Route"]: {} for row in csv.DictReader(src)}
    snap = {"start": args.start, "end": args.end, "total": {}, "pages": pages}
    notes = []
    for by_page in (False, True):
        search = search_report(args.start, args.end, by_page, token)
        sessions, threshold1 = ga_report(args.start, args.end, by_page, False, token)
        leads, threshold2 = ga_report(args.start, args.end, by_page, True, token)
        if threshold1 or threshold2:
            notes.append("GA4 flags this report as subject to thresholding.")
        for key in (set(search) | set(sessions) | set(leads)):
            if by_page and key not in snap["pages"]:
                continue
            target = snap["pages"][key] if by_page else snap["total"]
            for report in (search, sessions, leads):
                target.update(report.get(key, {}))
    if args.inspect:
        today = datetime.now(ZoneInfo("Asia/Kolkata")).date().isoformat()
        indexed = 0
        observed = 0
        for route, page in snap["pages"].items():
            result = post(INSPECT, {"inspectionUrl": "https://waleion.com" + route, "siteUrl": "sc-domain:waleion.com", "languageCode": "en-US"}, token)
            state = result.get("inspectionResult", {}).get("indexStatusResult", {})
            page["inspection"] = state.get("coverageState", "Unavailable")
            observed += int(state.get("verdict") in ("PASS", "FAIL", "NEUTRAL", "PARTIAL"))
            indexed += int(state.get("verdict") == "PASS")
        snap.update(inspectionDate=today, indexed=indexed if observed == len(snap["pages"]) else None)
    snap["notes"] = " ".join(dict.fromkeys(notes)) or "Final Search Console web data and consented GA4 reports. Missing source rows are left blank."
    return snap


def fmt(key, value):
    if value is None:
        return "—"
    if key in ("ctr", "conversion"):
        return f"{value:.2%}"
    if key in ("position", "lcp"):
        return f"{value:.2f}"
    return f"{value:,.0f}"


def render(records):
    blocks = []
    for i, s in enumerate(sorted(records, key=lambda r: (r["end"], r["start"], bool(r.get("label"))), reverse=True)):
        cards = []
        for k, name in METRICS + [("indexed", "Confirmed indexed"), ("qualified", "Qualified organic enquiries"), ("lcp", "Mobile field p75 LCP (s)")]:
            value = s.get(k) if k in ("indexed", "qualified", "lcp") else s["total"].get(k)
            cards.append(f"<div><dt>{name}</dt><dd>{fmt(k, value)}</dd></div>")
        rows = []
        for path, data in sorted(s["pages"].items(), key=lambda item: (not item[0].startswith("/services/"), item[0])):
            cells = "".join(f"<td>{fmt(k, data.get(k))}</td>" for k, _ in METRICS)
            rows.append(f"<tr><th scope=row>{escape(path)}</th>{cells}<td>{escape(data.get('inspection', '—'))}</td></tr>")
        counts = Counter(v["inspection"] for v in s["pages"].values() if "inspection" in v)
        coverage = " · ".join(f"{n} {escape(k)}" for k, n in sorted(counts.items())) or "Inspection not run for this snapshot."
        headers = "".join(f"<th>{name}</th>" for _, name in METRICS)
        blocks.append(f"""<details {'open' if i == 0 else ''}><summary>{escape(s['start'])} to {escape(s['end'])}{' · ' + escape(s['label']) if s.get('label') else ''}</summary>
<p>{escape(s['notes'])}</p><dl>{''.join(cards)}</dl><h3>Index coverage · {escape(s.get('inspectionDate', 'date unavailable'))}</h3>
<p>{coverage}</p><h3>Landing pages</h3><div class="scroll"><table><thead><tr><th>Landing page</th>{headers}<th>Inspection result</th></tr></thead>
<tbody>{''.join(rows)}</tbody></table></div></details>""")
    (DOCS / "organic-growth-dashboard.html").write_text("""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Waleion | Organic growth</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f6f1;color:#1e211f;font:16px/1.45 system-ui,sans-serif}main{max-width:1380px;margin:auto;padding:32px clamp(16px,4vw,54px)}h1{font-size:clamp(32px,5vw,64px);line-height:1.04;margin:16px 0}h3{margin-bottom:4px}a{color:#385e4a}details{margin:24px 0;padding:20px;border:1px solid #d5d5c9;border-radius:16px;background:white}summary{cursor:pointer;font-weight:650}dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}dl div{padding:12px;background:#f2f3ed;border-radius:8px}dt{font-size:13px}dd{font-size:25px;margin:6px 0 0}.scroll{overflow:auto;max-height:65vh}table{border-collapse:separate;border-spacing:0;width:100%;font-size:13px}th,td{text-align:right;padding:9px;border-bottom:1px solid #deded8}th:first-child,td:last-child{text-align:left}thead th{position:sticky;top:0;background:#ecefe8}p{max-width:100ch}footer{font-size:14px}</style>
<main><h1>Waleion organic growth</h1><p>Google search visibility, landing pages and enquiries. A dash means the source has no confirmed figure for this period. Select a date range below to review its results.</p>
<p><a href="https://search.google.com/search-console?resource_id=sc-domain%3Awaleion.com">Search Console</a> · <a href="https://analytics.google.com/analytics/web/#/a418615577p567367375/reports/intelligenthome">Google Analytics</a></p>"""
    + "".join(blocks) + """<footer>Search Console web totals use property aggregation. CTR is clicks divided by impressions. Average position comes from Google. GA4 uses the session source/medium google / organic and the initial landing page. Enquiry events count successful receipts. The enquiry session rate counts sessions with generate_lead divided by organic sessions. Google clicks and consented sessions have different definitions and reporting time zones. Qualified enquiries require a reconciled business record. Exclude staff, test receipts and spam before interpreting pipeline. Field LCP uses mobile p75 over 28 days, with scope recorded in the snapshot notes.</footer></main></html>""")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--start", type=date.fromisoformat)
    parser.add_argument("--end", type=date.fromisoformat)
    parser.add_argument("--inspect", action="store_true", help="Inspect the current audited sitemap URLs read-only")
    args = parser.parse_args()
    if bool(args.start) != bool(args.end) or (args.inspect and not args.start):
        parser.error("Specify both dates for a refresh.")
    if args.start:
        if args.start > args.end or args.end >= date.today():
            parser.error("Use a completed date range.")
        token = os.environ.get("WALEION_REPORTING_ACCESS_TOKEN")
        if not token:
            parser.error("Existing Google OAuth read access is required via WALEION_REPORTING_ACCESS_TOKEN.")
        args.start, args.end = args.start.isoformat(), args.end.isoformat()
        snap = refresh(args, token)
        HISTORY.mkdir(exist_ok=True)
        path = HISTORY / f"{args.start}_{args.end}.json"
        if path.exists():
            old = json.loads(path.read_text())
            for k in ("qualified", "lcp"):
                if k in old:
                    snap[k] = old[k]
            if not args.inspect and "inspectionDate" in old:
                for k in ("indexed", "inspectionDate"):
                    snap[k] = old[k]
                for route, data in old["pages"].items():
                    if "inspection" in data and route in snap["pages"]:
                        snap["pages"][route]["inspection"] = data["inspection"]
            if old.get("editorNotes"):
                snap["editorNotes"] = old["editorNotes"]
        temp = path.with_suffix(".tmp")
        temp.write_text(json.dumps(snap, indent=2) + "\n")
        temp.replace(path)
    records = [baseline(), *(json.loads(p.read_text()) for p in sorted(HISTORY.glob("*.json")))]
    for s in records:
        if s.get("editorNotes"):
            s["notes"] += " " + s["editorNotes"]
    render(records)


if __name__ == "__main__":
    main()
