"""Compare prerendered commercial content and crawl paths with the inspection receipt."""
import csv
import re
from collections import Counter, defaultdict
from html.parser import HTMLParser
from itertools import combinations
from pathlib import Path
from urllib.parse import urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
VOID = set("area base br col embed hr img input link meta param source track wbr".split())


class Reader(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.stack = []
        self.links = set()
        self.canonical = self.robots = ""
        self.parts = defaultdict(list)
        self.feed(html)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag not in VOID:
            self.stack.append(tag)
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs.get("href", "")
        if tag == "meta" and attrs.get("name") == "robots":
            self.robots = attrs.get("content", "")
        if tag == "meta" and attrs.get("name") == "description":
            self.parts["description"].append(attrs.get("content", ""))
        if tag in ("h1", "h2"):
            self.parts[tag + "count"].append(tag)

    def handle_endtag(self, tag):
        if tag in self.stack:
            del self.stack[len(self.stack) - 1 - self.stack[::-1].index(tag):]

    def handle_data(self, data):
        if not data.strip() or any(tag in self.stack for tag in ("script", "style", "nav", "footer", "noscript")):
            return
        for tag in ("title", "main", "h1", "h2"):
            if tag in self.stack:
                self.parts[tag].append(data.strip())


def links(route, hrefs):
    output = set()
    for href in hrefs:
        url = urlsplit(urljoin("https://waleion.com" + route, href))
        path = url.path.rstrip("/") or "/"
        if url.netloc == "waleion.com" and path != route:
            output.add(path)
    return output


def action(route):
    if route.startswith("/brand/"):
        return "Navigational artwork preview. Retain a distinct asset name and accessible description. Exclude from commercial outreach and indexing requests."
    if route.startswith("/services/"):
        return "Own supplier-selection queries. Review first non-brand landing queries and enquiries against the page-specific scope and linked example."
    if route.startswith("/work/"):
        return "Own the workflow case study. Verify claims, duration and permission against delivery records before outreach. Refer buyers to the linked service."
    if route.startswith("/projects/"):
        return "Own the named product search. Validate credit and outcome with the project owner before seeking a client citation."
    return {
        "/": "Own studio-selection queries. Evaluate broad search traffic by qualified enquiries and direct specialist queries to their services.",
        "/brand": "Own brand assets and link specific previews. Monitor branded navigation separately.",
        "/contact": "Own branded contact intent. Reconcile genuine receipts with consented leads and remove setup QA from business totals.",
        "/industries": "Own cross-sector discovery. Link each documented workflow to its case study and use commercial services for implementation queries.",
        "/work": "Own portfolio comparison. Lead with named shipped work and use individual projects for named searches.",
    }.get(route, "Legal or rights intent. Keep accurate and accessible. Exclude from acquisition targets.")


def main():
    with (ROOT / "docs/search-page-map.csv").open() as stream:
        rows = {r["Route"]: r for r in csv.DictReader(stream) if r["Indexable"] == "True"}
    # The inspection receipt is historical. Only audit routes in the current release.
    from xml.etree import ElementTree
    sitemap = ElementTree.parse(ROOT / ".next/server/app/sitemap.xml.body")
    active = {urlsplit(node.text).path or "/" for node in sitemap.findall("{*}url/{*}loc")}
    rows = {route: rows[route] for route in sorted(active)}
    readers, shingles = {}, {}
    incoming, earlier = defaultdict(set), defaultdict(set)
    for route, row in rows.items():
        file = ROOT / ".next/server/app" / ((route.strip("/") or "index") + ".html")
        page = readers[route] = Reader(file.read_text())
        words = re.findall(r"[\w’'-]+", " ".join(page.parts["main"]).lower())
        shingles[route] = set(zip(*(words[i:] for i in range(5))))
        for path in links(route, page.links):
            incoming[path].add(route)
        for path in links(route, row["Internal destinations"].split(", ")):
            earlier[path].add(route)
    nearest = {route: (-1, "") for route in rows}
    for a, b in combinations(rows, 2):
        union = shingles[a] | shingles[b]
        score = len(shingles[a] & shingles[b]) / len(union) if union else 0
        for x, y in ((a, b), (b, a)):
            if score > nearest[x][0]:
                nearest[x] = score, y
    counts = {key: Counter(" ".join(p.parts[key]) for p in readers.values()) for key in ("title", "description", "h1")}
    out = []
    for route, row in rows.items():
        page = readers[route]
        score, neighbour = nearest[route]
        titles = {key: " ".join(page.parts[key]) for key in counts}
        supporting = row["Supporting queries"].split(", ")
        if route.startswith("/brand/"):
            supporting = [term for term in supporting if term.lower() != "waleion brand guidelines"]
        if route == "/brand" and "Waleion brand guidelines" not in supporting:
            supporting.append("Waleion brand guidelines")
        out.append({
            "Route": route, "Primary query owner": row["Primary query"], "Supporting queries": ", ".join(supporting),
            "Intent": row["Intent"], "Inspection 2026-12-05": row["Google URL Inspection on 5 Dec 2026"],
            "Canonical": page.canonical, "Robots": page.robots, "Title": titles["title"], "H1": titles["h1"],
            "H1 count": len(page.parts["h1count"]), "H2 count": len(page.parts["h2count"]),
            "Repeated title, description or H1": ", ".join(k for k in counts if counts[k][titles[k]] > 1),
            "Main text words incl. shared modules": len(" ".join(page.parts["main"]).split()),
            "Most similar route": neighbour, "Shared five-word shingles (Jaccard %)": round(score * 100, 1),
            "Earlier distinct inbound pages": len(earlier[route]), "Build distinct inbound pages": len(incoming[route]),
            "New inbound pages": ", ".join(sorted(incoming[route] - earlier[route])),
            "Next editorial or conversion action": action(route),
        })
    with (ROOT / "docs/organic-page-audit.csv").open("w", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=list(out[0]))
        writer.writeheader()
        writer.writerows(out)
    print(f"{len(out)} indexable pages. Earlier orphans: {[k for k in rows if not earlier[k]]}. Build orphans: {[k for k in rows if not incoming[k]]}.")


if __name__ == "__main__":
    main()
