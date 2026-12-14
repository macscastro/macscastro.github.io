"""Turn the Word files in blog-texts/ into blog posts in _posts/.

Each file must be named YYYY-MM-DD-short-title.docx; the date is the post's date and the
short title becomes its web address. The post's title is taken from, in order: a paragraph
in Word's "Title" style, the first "Heading 1", or the file name.

Run by .github/workflows/blog.yml; can also be run by hand (needs pandoc installed):
    python3 scripts/docx_to_posts.py

A post keeps the extra lines you add to its front matter (doi:, description:, authors:)
when it is regenerated. Deleting a .docx deletes the post made from it.
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "blog-texts"
POSTS = ROOT / "_posts"
MEDIA = Path("images") / "blog"
NAME = re.compile(r"^\d{4}-\d{2}-\d{2}-[\w-]+$")


def pandoc(*args):
    return subprocess.run(["pandoc", *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def doc_title(docx):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as t:
        t.write("$if(title)$$title$$endif$")
    try:
        return pandoc(str(docx), "-t", "plain", "--template", t.name).strip()
    finally:
        Path(t.name).unlink()


def front_matter(path):
    """Return the existing front matter lines of a post, if any."""
    if not path.exists():
        return []
    m = re.match(r"---\n(.*?)\n---\n", path.read_text(encoding="utf-8"), re.S)
    return m.group(1).splitlines() if m else []


def yaml_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def convert(docx):
    stem = docx.stem
    out = POSTS / f"{stem}.html"
    body = pandoc(str(docx.relative_to(ROOT)), "-t", "html5", "--wrap=none",
                  f"--extract-media={(MEDIA / stem).as_posix()}")
    # Images: make paths absolute so they work from the post's own address
    body = re.sub(r'src="(images/blog/[^"]+)"', r'src="/\1"', body)

    title = doc_title(docx)
    if not title:
        m = re.match(r"\s*<h1[^>]*>(.*?)</h1>\s*", body, re.S)
        if m:
            title = html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip()
            body = body[m.end():]
    if not title:
        title = stem[11:].replace("-", " ").capitalize()

    # The page shows the title as the only <h1>: move the text's headings down so the
    # top level used in the text becomes <h2>
    levels = [int(n) for n in re.findall(r"<h([1-6])[\s>]", body)]
    if levels and min(levels) < 2:
        shift = 2 - min(levels)
        body = re.sub(r"<(/?)h([1-6])\b", lambda m: f"<{m.group(1)}h{min(int(m.group(2)) + shift, 6)}", body)

    # Short summary for the blog page and search results: the first paragraph
    first = re.search(r"<p>(.*?)</p>", body, re.S)
    summary = html.unescape(re.sub(r"<[^>]+>", "", first.group(1))).strip() if first else ""
    summary = re.sub(r"\s+", " ", summary)
    if len(summary) > 220:
        summary = summary[:220].rsplit(" ", 1)[0] + "…"

    kept = [l for l in front_matter(out) if not re.match(r"(title|source|auto_description):", l)]
    lines = [f"title: {yaml_str(title)}", f"source: blog-texts/{docx.name}"]
    if summary and not any(l.startswith("description:") for l in kept):
        lines.append(f"auto_description: {yaml_str(summary)}")
    lines += kept
    # Escape braces so Jekyll does not read {{ or {% in the text as template code
    body = body.replace("{", "&#123;").replace("}", "&#125;")
    text = "---\n" + "\n".join(lines) + "\n---\n" + body.strip() + "\n"
    if not out.exists() or out.read_text(encoding="utf-8") != text:
        out.write_text(text, encoding="utf-8")
        print(f"wrote {out.relative_to(ROOT)}  ({title})")


def main():
    POSTS.mkdir(exist_ok=True)
    sources = set()
    for docx in sorted(SRC.glob("*.docx")):
        if docx.name.startswith("~$"):   # Word's lock files
            continue
        if not NAME.match(docx.stem):
            print(f"::warning::Skipping {docx.name}: name it YYYY-MM-DD-short-title.docx")
            continue
        sources.add(f"blog-texts/{docx.name}")
        convert(docx)
    # Remove posts whose Word file was deleted
    for post in POSTS.glob("*.html"):
        src = next((l[7:].strip() for l in front_matter(post) if l.startswith("source:")), None)
        if src and src not in sources:
            post.unlink()
            print(f"removed {post.relative_to(ROOT)} ({src} was deleted)")


if __name__ == "__main__":
    sys.exit(main())
