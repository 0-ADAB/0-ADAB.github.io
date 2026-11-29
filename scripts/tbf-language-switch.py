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


def build_switch_html(english: bool) -> str:
    if english:
        zh_class = "tbf-lang-link"
        en_class = "tbf-lang-link active"
    else:
        zh_class = "tbf-lang-link active"
        en_class = "tbf-lang-link"

    return f'''
<div class="tbf-language-switch" aria-label="Language switch">
  <a class="{zh_class}" href="/" hreflang="zh-CN" data-router-ignore="" title="切换到中文首页">ZH</a>
  <a class="{en_class}" href="/en/" hreflang="en" data-router-ignore="" title="Switch to English homepage">EN</a>
</div>
'''.strip()


def patch_page(path, english):
    text = path.read_text(encoding="utf-8")
    loc = HeaderLocator(text)

    if loc.has_switch:
        return True

    if loc.button_insert is None or loc.html_insert is None:
        return False

    switch_html = build_switch_html(english)

    edits = [(loc.button_insert, switch_html)]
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
        raise SystemExit("Missing English output: public/en/index.html")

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
        raise SystemExit("Cannot locate the header area on both homepages.")

    print(f"TBF language switch inserted: {counts['zh']} Chinese pages, {counts['en']} English pages.")


if __name__ == "__main__":
    main()
