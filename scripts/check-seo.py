"""Check Next's prerendered production pages. Run after npm run build."""
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
from xml.etree import ElementTree
import json
import struct
import sys

APP = Path(".next/server/app")
PUBLIC = Path("public")
ORIGIN = "https://waleion.com"
errors = []


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.tags = defaultdict(list)
        self.content = defaultdict(list)
        self.ids = set()
        self.visible_text = []
        self.in_body = False
        self.in_script = False
        self.jsonld = []
        self.capture = None
        self.buffer = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "body":
            self.in_body = True
        if tag in ("script", "style"):
            self.in_script = True
        attrs = dict(attrs)
        self.tags[tag].append(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag in ("title", "h1") or (tag == "script" and attrs.get("type") == "application/ld+json"):
            self.capture = tag
            self.buffer = []

    def handle_endtag(self, tag):
        if tag == "body":
            self.in_body = False
        if tag in ("script", "style"):
            self.in_script = False
        if self.capture == tag:
            value = "".join(self.buffer).strip()
            if tag == "script":
                self.jsonld.append(json.loads(value))
            else:
                self.content[tag].append(value)
            self.capture = None

    def handle_data(self, value):
        if self.in_body and not self.in_script:
            self.visible_text.append(value)
        if self.capture:
            self.buffer.append(value)

    def meta(self, key):
        return [tag.get("content", "") for tag in self.tags["meta"] if key in (tag.get("name"), tag.get("property"))]


def check(ok, issue):
    if not ok:
        errors.append(issue)


def asset(path):
    return (PUBLIC / path.lstrip("/")).is_file() or (APP / (path.lstrip("/") + ".body")).is_file()


def verify_asset(url, route):
    target = urlsplit(url)
    if target.path == "/_next/image":
        url = parse_qs(target.query).get("url", [""])[0]
        target = urlsplit(url)
    if target.scheme == "data" or target.netloc and target.netloc != urlsplit(ORIGIN).netloc:
        return
    check(asset(unquote(target.path)), f"{route} references missing asset {url}")


pages = {}
for file in APP.rglob("*.html"):
    route = "/" + file.relative_to(APP).with_suffix("").as_posix()
    pages["/" if route == "/index" else route] = Page(file.read_text())

sitemap = ElementTree.parse(APP / "sitemap.xml.body")
locations = [item.text for item in sitemap.findall("./{*}url/{*}loc")]
check(len(set(locations)) == len(locations), "Duplicate sitemap URL")
check(all(url.startswith(ORIGIN + "/") or url == ORIGIN for url in locations), "Unexpected sitemap origin")
indexable = {urlsplit(url).path or "/" for url in locations}
check(indexable == set(pages) - {"/thank-you", "/meeting-thank-you", "/_not-found"}, "Sitemap and public page inventory differ")
for entry in sitemap.findall("./{*}url"):
    route = urlsplit(entry.findtext("{*}loc")).path or "/"
    image_urls = [node.text for node in entry.findall("./{*}image/{*}loc")]
    if route == "/" or route.startswith("/services/"):
        rendered = {tag.get("src") for tag in pages[route].tags["img"]}
        check(bool(image_urls), f"{route} missing sitemap images")
        for url in image_urls:
            path = urlsplit(url).path
            check(url.startswith(ORIGIN + "/") and path in rendered and asset(path), f"{route} invalid sitemap image {url}")
rules = (APP / "robots.txt.body").read_text()
check("Sitemap: " + ORIGIN + "/sitemap.xml" in rules and "Disallow: /thank-you" not in rules, "Robots/sitemap conflict")

manifest = json.loads((APP / "manifest.webmanifest.body").read_text())
icon_sizes = {icon["src"]: tuple(map(int, icon["sizes"].split("x"))) for icon in manifest["icons"]}
icon_sizes.update({"/apple-icon.png": (180, 180), "/favicon.png": (32, 32)})
for size in (16, 48, 96):
    icon_sizes[f"/icons/waleion-{size}.png"] = (size, size)
for src, size in icon_sizes.items():
    file = PUBLIC / src.lstrip("/")
    if not file.exists():
        file = APP / (src.lstrip("/") + ".body")
    with file.open("rb") as stream:
        header = stream.read(24)
    check(header.startswith(b"\x89PNG\r\n\x1a\n") and struct.unpack(">II", header[16:24]) == size, f"Incorrect icon size at {src}")
check(any(item.get("purpose") == "maskable" for item in manifest["icons"]), "Missing maskable icon")
check(ElementTree.parse(PUBLIC / "favicon.svg").getroot().tag.endswith("svg"), "Invalid SVG favicon")
ico = (APP / "favicon.ico.body").read_bytes()
check(struct.unpack_from("<HHH", ico) == (0, 1, 3) and [ico[6 + 16*i] for i in range(3)] == [16, 32, 48], "ICO frame sizes")

labels = defaultdict(list)
descriptions = defaultdict(list)
linked = defaultdict(set)
mapping = []
images = 0
anchors = 0
for route, page in sorted(pages.items()):
    check("cookie-consent-title" not in page.ids, f"{route} displays cookie preferences before reading the saved choice")
    check("Gangaram Sumanth Reddy" not in " ".join(page.visible_text), f"{route} displays Waleion founder")
    robots = ",".join(page.meta("robots"))
    expected_index = route in indexable
    check(("noindex" not in robots) == expected_index, f"{route} robots: {robots}")
    check(len(page.content["h1"]) == 1, f"{route} needs one H1")
    if route in ("/contact", "/privacy/data-rights"):
        action = "/api/contact" if route == "/contact" else "/api/data-rights"
        check(any(tag.get("action") == action for tag in page.tags["form"]), f"{route} form missing from initial HTML")
    check(len(page.content["title"]) == 1, f"{route} needs one title")
    title = page.content["title"][0]
    if route == "/":
        check(title == "Waleion - Building Software That Moves Business Forward", "Incorrect homepage title")
    desc = page.meta("description")
    check(len(desc) == 1 and desc[0].strip(), f"{route} needs one description")
    check(not page.meta("keywords"), f"{route} has meta keywords")
    if route != "/_not-found":
        canonical = [tag.get("href", "").rstrip("/") for tag in page.tags["link"] if tag.get("rel") == "canonical"]
        check(canonical == [(ORIGIN + route).rstrip("/")], f"{route} canonical: {canonical}")
        labels[title].append(route)
        descriptions[desc[0]].append(route)
        for key in ["og:title", "og:description", "og:url", "og:image", "twitter:title", "twitter:description", "twitter:image", "twitter:card"]:
            values = page.meta(key)
            check(len(values) == 1 and values[0], f"{route} {key}: {values}")
            if key.endswith(":image") and values:
                verify_asset(values[0], route)
                image = PUBLIC / urlsplit(values[0]).path.lstrip("/")
                if image.is_file():
                    with image.open("rb") as stream:
                        header = stream.read(24)
                    check(header[:8] == b"\x89PNG\r\n\x1a\n" and struct.unpack(">II", header[16:24]) == (1200, 630), f"{route} invalid social image")
        check(page.meta("og:title") == [title] and page.meta("twitter:title") == [title], f"{route} inconsistent titles")
        check(page.meta("og:description") == desc and page.meta("twitter:description") == desc, f"{route} inconsistent descriptions")
        check(page.meta("twitter:image") == page.meta("og:image"), f"{route} inconsistent preview image")
        check([url.rstrip("/") for url in page.meta("og:url")] == canonical, f"{route} OG URL differs from canonical")
    nodes = [node for graph in page.jsonld for node in graph.get("@graph", [graph])]
    types = {node.get("@type") for node in nodes}
    check({"Organization", "WebSite"} <= types, f"{route} lacks site graph")
    if expected_index:
        check(bool(types & {"WebPage", "CollectionPage", "ContactPage"}) and (route == "/" or "BreadcrumbList" in types), f"{route} incomplete page schema")
    for node in nodes:
        if node.get("@type") == "BreadcrumbList":
            check(len(node["itemListElement"]) >= 2, f"{route} incomplete breadcrumb trail")
        if node.get("@type") == "Organization":
            check(node.get("founder", {}).get("name") == "Gangaram Sumanth Reddy", f"{route} invalid founder")
            verify_asset(node["logo"]["url"], route)
        if node.get("@type") == "Service":
            check(node["provider"]["@id"] == ORIGIN + "/#organization", f"{route} invalid service provider")
    if route.startswith("/services/"):
        check("Service" in types, f"{route} lacks Service")
    for tag in page.tags["img"]:
        images += 1
        check("alt" in tag, f"{route} missing alt")
        verify_asset(tag.get("src", ""), route)
        for candidate in tag.get("srcset", "").split(","):
            if candidate.strip():
                verify_asset(candidate.strip().split()[0], route)
    for link in page.tags["a"]:
        href = link.get("href", "")
        url = urlsplit(urljoin(ORIGIN + route, href))
        if url.netloc != "waleion.com" or url.scheme not in ("http", "https"):
            continue
        anchors += 1
        target = unquote(url.path.rstrip("/")) or "/"
        if target in pages:
            linked[route].add(target)
            check(not url.fragment or unquote(url.fragment) in pages[target].ids, f"{route} broken fragment {href}")
        else:
            check(asset(target), f"{route} broken link {href}")
    mapping.append({"route": route, "title": title, "description": desc[0], "h1": page.content["h1"][0], "index": expected_index})

for group in [labels, descriptions]:
    for value, routes in group.items():
        check(len(routes) == 1, f"Duplicate metadata on {routes}: {value}")
# The brand guide is a sitemap entry point. Its cards must link to every preview.
brand_previews = {route for route in indexable if route.startswith("/brand/")}
check(brand_previews == {route for route in linked["/brand"] if route.startswith("/brand/")}, "Brand card links differ from the preview sitemap")
check(all("download" not in link for route in {"/brand"} | brand_previews for link in pages[route].tags["a"]), "Brand page offers a download")
check(not asset("/brand/waleion-brand-kit.zip"), "Public brand archive is available")
reached = {"/", "/brand"}
while True:
    new = {ref for path in reached for ref in linked[path]} - reached
    if not new:
        break
    reached.update(new)
# Brand is deliberately discovered through the sitemap without a visible site link.
check(not (indexable - reached), f"Orphaned routes: {indexable - reached}")
check(all("/brand" not in targets for path, targets in linked.items() if path != "/brand" and path not in brand_previews), "Brand page linked from visible site")
if len(sys.argv) == 2:
    Path(sys.argv[1]).write_text(json.dumps(mapping, ensure_ascii=False, indent=2) + "\n")
print(f"{len(pages)} HTML pages, {len(indexable)} indexable routes, {anchors} internal links, {images} image elements")
for issue, count in Counter(errors).items():
    print(f"FAIL ({count}) {issue}")
sys.exit(bool(errors))
