"""Render content/notes/<name>.md -> <name>.html -> <name>.pdf (landscape, 3 columns, KaTeX).

Usage (repo venv only):  .venv/bin/python -I content/notes/build.py [cheat-sheet]

Minimal Markdown subset: #/##/### headings, paragraphs, -/* lists (nested by 2-space
indent), 1. lists, | tables |, > blockquotes, ---, **bold**, *italic*, `code`, [text](url).
Math ($...$, $$...$$) is protected from Markdown processing and rendered by KaTeX.
"""
import html
import re
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CHROME = shutil.which("google-chrome") or shutil.which("chromium")

CSS = """
@page { size: letter landscape; margin: 0.3in 0.3in 0.35in 0.3in; }
html { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 7.4pt; line-height: 1.22; color: #111; }
body { margin: 0; }
main { column-count: 3; column-gap: 0.18in; column-rule: 0.5pt solid #bbb; }
h1 { column-span: all; font-size: 12pt; margin: 0 0 3pt; border-bottom: 1.5pt solid #234; }
h2 { font-size: 8.6pt; margin: 5pt 0 2pt; padding: 1pt 4pt; background: #1f3a5f; color: #fff;
     break-after: avoid; }
h3 { font-size: 7.8pt; margin: 3pt 0 1pt; color: #1f3a5f; break-after: avoid; }
p { margin: 1.5pt 0; }
ul, ol { margin: 1pt 0; padding-left: 10pt; }
li { margin: 0.5pt 0; }
table { border-collapse: collapse; width: 100%; margin: 2pt 0; break-inside: avoid; }
th, td { border: 0.4pt solid #999; padding: 0.5pt 2pt; vertical-align: top; }
th { background: #e8eef5; }
blockquote { margin: 2pt 0; padding: 1pt 4pt; border-left: 2pt solid #c80; background: #fff7e6; }
code { font-size: 0.92em; background: #f2f2f2; padding: 0 1px; }
hr { border: 0; border-top: 0.5pt solid #999; margin: 3pt 0; }
.katex { font-size: 1.0em; }
.katex-mathml { display: none !important; }  /* hidden MathML otherwise adds a blank trailing PDF page */
img.fig { display: inline-block; width: 100%; aspect-ratio: 400 / 190; height: auto; margin: 2pt 0; }  /* fixed aspect so Chrome multicol lays out before the SVG loads (else blank page 1) */
.katex-display { margin: 1.5pt 0; overflow: hidden; }
a { color: inherit; text-decoration: none; }
"""

MATH_RE = re.compile(r"\$\$.+?\$\$|(?<!\\)\$(?!\s)(?:\\\$|[^$\n])+?(?<!\s)\$", re.S)


def protect_math(text):
    store = []

    def repl(m):
        store.append(m.group(0))
        return f"\x00{len(store) - 1}\x00"

    return MATH_RE.sub(repl, text), store


def restore_math(text, store):
    return re.sub(r"\x00(\d+)\x00", lambda m: html.escape(store[int(m.group(1))], quote=False), text)


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", s)
    s = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", r'<img class="fig" src="\2" alt="\1">', s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return s


def render_list(lines):
    """lines: list of (indent, ordered, text). Returns nested HTML."""
    out, stack = [], []  # stack of (indent, tag)
    for indent, ordered, text in lines:
        tag = "ol" if ordered else "ul"
        if not stack or indent > stack[-1][0]:
            out.append(f"<{tag}>")
            stack.append((indent, tag))
        else:
            while stack and indent < stack[-1][0]:
                out.append(f"</li></{stack.pop()[1]}>")
            out.append("</li>")
        out.append(f"<li>{inline(text)}")
    while stack:
        out.append(f"</li></{stack.pop()[1]}>")
    return "".join(out)


def md_to_html(md):
    md = re.sub(r"\A---\n.*?\n---\n", "", md, flags=re.S)  # drop YAML front matter
    md, store = protect_math(md)
    blocks, lines, i = [], md.split("\n"), 0
    LIST_RE = re.compile(r"^(\s*)([-*]|\d+[.)])\s+(.*)$")
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if m := re.match(r"^(#{1,4})\s+(.*)$", line):
            n = len(m.group(1))
            blocks.append(f"<h{n}>{inline(m.group(2))}</h{n}>")
            i += 1
        elif re.match(r"^\s*(-{3,}|\*{3,})\s*$", line):
            blocks.append("<hr>")
            i += 1
        elif line.lstrip().startswith("|"):
            rows = []
            while i < len(lines) and lines[i].lstrip().startswith("|"):
                rows.append(lines[i].strip().strip("|"))
                i += 1
            cells = [[c.strip() for c in r.split("|")] for r in rows]
            has_head = len(cells) > 1 and all(re.match(r"^:?-+:?$", c) for c in cells[1] if c)
            h = ["<table>"]
            if has_head:
                h.append("<tr>" + "".join(f"<th>{inline(c)}</th>" for c in cells[0]) + "</tr>")
                cells = cells[2:]
            for r in cells:
                h.append("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>")
            h.append("</table>")
            blocks.append("".join(h))
        elif line.lstrip().startswith(">"):
            quote = []
            while i < len(lines) and lines[i].lstrip().startswith(">"):
                quote.append(lines[i].lstrip()[1:].strip())
                i += 1
            blocks.append(f"<blockquote>{inline(' '.join(quote))}</blockquote>")
        elif LIST_RE.match(line):
            items = []
            while (i < len(lines) and lines[i].strip()
                   and not re.match(r"^\s*(#{1,4}\s|\||>|\x00\d+\x00\s*$)", lines[i])):
                m = LIST_RE.match(lines[i])
                if m:
                    items.append([len(m.group(1)), m.group(2)[0].isdigit(), m.group(3)])
                elif items:  # continuation line
                    items[-1][2] += " " + lines[i].strip()
                i += 1
            blocks.append(render_list(items))
        else:
            para = []
            while (i < len(lines) and lines[i].strip()
                   and not re.match(r"^(#{1,4}\s|\s*\||\s*>|\s*([-*]|\d+[.)])\s)", lines[i])):
                para.append(lines[i].strip())
                i += 1
            blocks.append(f"<p>{inline(' '.join(para))}</p>")
    return restore_math("\n".join(blocks), store)


def build(name):
    src = HERE / f"{name}.md"
    out_html, out_pdf = HERE / f"{name}.html", HERE / f"{name}.pdf"
    body = md_to_html(src.read_text(encoding="utf-8"))
    k = "vendor/katex"
    page = f"""<!doctype html><html><head><meta charset="utf-8"><title>{name}</title>
<link rel="stylesheet" href="{k}/katex.min.css"><style>{CSS}</style>
<script src="{k}/katex.min.js"></script><script src="{k}/contrib/auto-render.min.js"></script>
</head><body><main>
{body}
</main><script>
renderMathInElement(document.body, {{
  delimiters: [{{left: "$$", right: "$$", display: true}}, {{left: "$", right: "$", display: false}}],
  throwOnError: false, errorColor: "#c00"
}});
document.title = "rendered:" + document.querySelectorAll(".katex-error").length;
</script></body></html>"""
    out_html.write_text(page, encoding="utf-8")
    if not CHROME:
        sys.exit("google-chrome not found; HTML written to " + str(out_html))
    subprocess.run([CHROME, "--headless", "--disable-gpu", "--no-pdf-header-footer",
                    "--virtual-time-budget=10000", f"--print-to-pdf={out_pdf}",
                    out_html.as_uri()], check=True, capture_output=True)
    dump = subprocess.run([CHROME, "--headless", "--disable-gpu", "--virtual-time-budget=10000",
                           "--dump-dom", out_html.as_uri()], capture_output=True, text=True).stdout
    n_err = dump.count('class="katex-error"')
    print(f"wrote {out_html.name}, {out_pdf.name}; KaTeX errors: {n_err}")
    for m in re.finditer(r'class="katex-error"[^>]*title="([^"]*)"', dump):
        print("  -", html.unescape(m.group(1))[:160])


if __name__ == "__main__":
    build(sys.argv[1] if len(sys.argv) > 1 else "cheat-sheet")
