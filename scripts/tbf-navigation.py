#!/usr/bin/env python3
"""Inject the main/BCI site switch and language switch into built TBF pages."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys


SITE_LABELS = {
    "main": {"zh": "主站", "en": "Main site"},
    "bci": {"zh": "BCI 子站", "en": "BCI subsite"},
}
LANG_LABELS = {"zh": "中", "en": "EN"}
LANG_ATTRS = {"zh": "zh-CN", "en": "en"}
ROUTES = {
    ("main", "zh"): "/",
    ("main", "en"): "/en/",
    ("bci", "zh"): "/bci/",
    ("bci", "en"): "/bci/en/",
}


class HeaderLocator(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.starts = [0] + [m.end() for m in re.finditer("\n", text)]
        self.header_depth = 0
        self.html_insert = None
        self.title_insert = None
        self.button_insert = None
        self.has_site_switch = False
        self.has_language_switch = False
        self.has_site_marker = False
        self.has_language_marker = False
        self._title_tag = None
        self.feed(text)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        line, col = self.getpos()
        pos = self.starts[line - 1] + col

        if tag == "html":
            self.has_site_marker = "data-tbf-site" in attrs
            self.has_language_marker = "data-tbf-language" in attrs
            self.html_insert = pos + len(self.get_starttag_text()) - 1

        if tag == "header":
            self.header_depth += 1

        if self.header_depth:
            if "tbf-site-switch" in classes:
                self.has_site_switch = True
            if "tbf-language-switch" in classes:
                self.has_language_switch = True
            if tag in ("h1", "h2") and "page-title" in classes and self._title_tag is None:
                self._title_tag = tag
            if tag == "button" and "darkmode" in classes and self.button_insert is None:
                self.button_insert = pos

    def handle_endtag(self, tag):
        if self._title_tag == tag:
            line, col = self.getpos()
            self.title_insert = self.starts[line - 1] + col + len(f"</{tag}>")
            self._title_tag = None
        if tag == "header":
            self.header_depth = max(0, self.header_depth - 1)


def build_language_switch(site, lang, available):
    items = []
    for code in ("zh", "en"):
        label = LANG_LABELS[code]
        if code == lang:
            items.append(
                f'  <span class="tbf-lang-link active" aria-current="true">{label}</span>'
            )
        elif available[(site, code)]:
            title = (
                "切换到中文首页"
                if code == "zh" and site == "main"
                else "切换到 BCI 中文首页"
                if code == "zh"
                else "Switch to English homepage"
                if site == "main"
                else "Switch to the BCI English homepage"
            )
            items.append(
                f'  <a class="tbf-lang-link" href="{ROUTES[(site, code)]}" '
                f'hreflang="{LANG_ATTRS[code]}" data-router-ignore="" '
                f'title="{title}">{label}</a>'
            )
        else:
            title = "英文版尚未发布" if code == "en" else "中文版尚未发布"
            items.append(
                f'  <span class="tbf-lang-link disabled" aria-disabled="true" '
                f'title="{title}">{label}</span>'
            )

    return (
        '<div class="tbf-language-switch" aria-label="Language switch">\n'
        + "\n".join(items)
        + "\n</div>"
    )


def build_site_switch(site, lang, available):
    items = []
    for candidate in ("main", "bci"):
        label = SITE_LABELS[candidate][lang]
        if candidate == site:
            items.append(
                f'  <span class="tbf-site-link active" aria-current="page">{label}</span>'
            )
        elif available[(candidate, lang)]:
            items.append(
                f'  <a class="tbf-site-link" href="{ROUTES[(candidate, lang)]}" '
                f'data-router-ignore="">{label}</a>'
            )
        else:
            status = "筹备中" if lang == "zh" else "Coming soon"
            title = (
                "BCI 子站尚未发布"
                if lang == "zh"
                else "BCI subsite is not published yet"
            )
            items.append(
                f'  <span class="tbf-site-link disabled" aria-disabled="true" '
                f'title="{title}">{label}'
                f'<span class="tbf-nav-status">{status}</span></span>'
            )

    aria = "站点切换" if lang == "zh" else "Site navigation"
    return (
        f'<nav class="tbf-site-switch" aria-label="{aria}">\n'
        + "\n".join(items)
        + "\n</nav>"
    )


def classify_page(relative_path):
    parts = relative_path.parts
    if parts[0] == "bci":
        lang = "en" if len(parts) > 1 and parts[1] == "en" else "zh"
        return "bci", lang
    return "main", "en" if parts[0] == "en" else "zh"


def patch_page(path, site, lang, available):
    text = path.read_text(encoding="utf-8")
    loc = HeaderLocator(text)

    if loc.has_site_switch and loc.has_language_switch:
        return "skipped"
    if loc.has_site_switch or loc.has_language_switch:
        return "partial"
    if loc.title_insert is None or loc.button_insert is None or loc.html_insert is None:
        return "no-header"

    edits = [
        (loc.title_insert, build_site_switch(site, lang, available)),
        (loc.button_insert, build_language_switch(site, lang, available)),
    ]
    if not loc.has_site_marker:
        edits.append((loc.html_insert, f' data-tbf-site="{site}"'))
    if not loc.has_language_marker:
        edits.append((loc.html_insert, f' data-tbf-language="{lang}"'))

    for pos, insertion in sorted(edits, reverse=True):
        text = text[:pos] + insertion + text[pos:]

    path.write_text(text, encoding="utf-8")
    return "patched"


def main():
    public = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()

    available = {
        ("main", "zh"): (public / "index.html").is_file(),
        ("main", "en"): (public / "en" / "index.html").is_file(),
        ("bci", "zh"): (public / "bci" / "index.html").is_file(),
        ("bci", "en"): (public / "bci" / "en" / "index.html").is_file(),
    }
    if not available[("main", "zh")]:
        raise SystemExit("Missing Chinese main output: public/index.html")
    if not available[("main", "en")]:
        raise SystemExit("Missing English main output: public/en/index.html")

    homes = {
        ("main", "zh"): {"index.html"},
        ("main", "en"): {"en/index.html"},
    }
    if available[("bci", "zh")]:
        homes[("bci", "zh")] = {"bci/index.html"}
    if available[("bci", "en")]:
        homes[("bci", "en")] = {"bci/en/index.html"}

    counts = {key: 0 for key in available}
    skipped = 0
    home_ok = set()

    for path in sorted(public.rglob("*.html")):
        rel = path.relative_to(public)
        site, lang = classify_page(rel)
        state = patch_page(path, site, lang, available)
        if state == "partial":
            raise SystemExit(f"Partially patched navigation in {rel}; rebuild public first.")
        if state == "no-header":
            continue
        counts[(site, lang)] += 1
        if state == "skipped":
            skipped += 1
        if rel.as_posix() in homes.get((site, lang), set()):
            home_ok.add((site, lang))

    for key, required_homes in homes.items():
        if key not in home_ok:
            raise SystemExit(
                f"Cannot locate the header area on the homepage(s): {', '.join(sorted(required_homes))}"
            )

    summary = ", ".join(
        f"{site}-{lang} {counts[(site, lang)]}" for (site, lang) in counts
    )
    print(f"TBF site and language switches inserted: {summary}; already patched {skipped}.")


if __name__ == "__main__":
    main()
