"""Add language links to generated TBF HTML, without modifying Quartz plugins."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys


class HeaderLocator(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.starts = [0] + [m.end() for m in re.finditer("\n", text)]
        self.header_depth = 0
        self.html_insert = None
        self.button_insert = None
        self.has_switch = False
        self.has_language_marker = False
        self.feed(text)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = (attrs.get("class") or "").split()
        line, col = self.getpos()
        pos = self.starts[line - 1] + col
        if tag == "html":
            self.has_language_marker = "data-tbf-language" in attrs
            self.html_insert = pos + len(self.get_starttag_text()) - 1
        if tag == "header":
            self.header_depth += 1
        if self.header_depth:
            if "tbf-language-switch" in classes:
                self.has_switch = True
            if tag == "button" and "darkmode" in classes:
                if self.button_insert is None:
                    self.button_insert = pos

    def handle_endtag(self, tag):
        if tag == "header":
            self.header_depth = max(0, self.header_depth - 1)


def patch_page(path, english):
    text = path.read_text(encoding="utf-8")
    loc = HeaderLocator(text)
    if loc.has_switch:
        return True
    if loc.button_insert is None or loc.html_insert is None:
        return False  # Redirects and pages without a normal header.
    if english:
        href, label, lang, title = "/", "中文", "zh-CN", "Switch to Chinese homepage"
    else:
        href, label, lang, title = "/en/", "EN", "en", "切换至英文首页"
    link = (
        f'<a class="tbf-language-switch" href="{href}" '
        f'hreflang="{lang}" data-router-ignore="" '
        f'aria-label="{title}" title="{title}">{label}</a>'
    )
    edits = [(loc.button_insert, link)]
    if not loc.has_language_marker:
        language = "en" if english else "zh"
        edits.append((loc.html_insert, f' data-tbf-language="{language}"'))
    for pos, insertion in sorted(edits, reverse=True):
        text = text[:pos] + insertion + text[pos:]
    path.write_text(text, encoding="utf-8")
    return True


def main():
    public = Path(sys.argv[1] if len(sys.argv) > 1 else "public")
    if not (public / "index.html").is_file():
        raise SystemExit("Missing Chinese output: public/index.html")
    if not (public / "en/index.html").is_file():
        print("::warning::English homepage not built; no language switch added.")
        return
    counts = {"zh": 0, "en": 0}
    home_ok = {"zh": False, "en": False}
    for path in sorted(public.rglob("*.html")):
        rel = path.relative_to(public)
        english = rel.parts[0] == "en"
        lang = "en" if english else "zh"
        if patch_page(path, english):
            counts[lang] += 1
            if rel.as_posix() in ("index.html", "en/index.html"):
                home_ok[lang] = True
    if not all(home_ok.values()):
        raise SystemExit("Cannot locate the header/darkmode button on both homepages.")
    print(f"TBF language links: {counts['zh']} Chinese, {counts['en']} English pages.")


if __name__ == "__main__":
    main()
