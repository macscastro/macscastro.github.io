"""Turn the Word files in blog-texts/ into blog posts in _posts/.

Each file must be named YYYY-MM-DD-short-title.docx; the date is the post's date and the
short title becomes its web address. The post's title is taken from, in order: a paragraph
in Word's "Title" style, the first "Heading 1", or the file name.

Translations go in blog-texts/es/ and blog-texts/pt/, under the same file name as the English
text. They become posts in _translations/, at the same web address with /es or /pt in front.

Run by .github/workflows/blog.yml; can also be run by hand (needs pandoc installed):
    python3 scripts/docx_to_posts.py

A post keeps the extra lines you add to its front matter (doi:, description:, authors:)
when it is regenerated. Deleting a .docx deletes the post made from it.
"""
import filecmp
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "blog-texts"
POSTS = ROOT / "_posts"
TRANSLATIONS = ROOT / "_translations"
LANGUAGES = ("es", "pt")
MEDIA = Path("images") / "blog"
NAME = re.compile(r"^\d{4}-\d{2}-\d{2}-[\w-]+$")


def pandoc(*args):
    return subprocess.run(["pandoc", *args], cwd=ROOT, check=True, capture_output=True, text=True).stdout


def doc_title(docx):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as t:
        t.write("$if(title)$$title$$endif$")
    try:
        return " ".join(pandoc(str(docx), "-t", "plain", "--template", t.name).split())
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


def reuse_images(body, media, original):
    """Use the English post's copy of each image that is the same, and delete the duplicate."""
    for img in sorted((ROOT / media).rglob("*")):
        same = img.is_file() and next((o for o in (ROOT / original).rglob("*")
                                       if o.is_file() and filecmp.cmp(o, img, shallow=False)), None)
        if same:
            body = body.replace(img.relative_to(ROOT).as_posix(), same.relative_to(ROOT).as_posix())
            img.unlink()
    for folder in (media / "media", media, media.parent):
        if (ROOT / folder).is_dir() and not any((ROOT / folder).iterdir()):
            (ROOT / folder).rmdir()
    return body


def convert(docx, lang=None):
    stem = docx.stem
    out = (TRANSLATIONS / lang if lang else POSTS) / f"{stem}.html"
    media = MEDIA / lang / stem if lang else MEDIA / stem
    body = pandoc(str(docx.relative_to(ROOT)), "-t", "html5", "--wrap=none",
                  f"--extract-media={media.as_posix()}")
    if lang:
        body = reuse_images(body, media, MEDIA / stem)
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

    kept = [l for l in front_matter(out) if not re.match(r"(title|source|auto_description|lang|date|original|permalink):", l)]
    lines = [f"title: {yaml_str(title)}", f"source: {docx.relative_to(ROOT).as_posix()}"]
    if lang:
        address = "/blog/{}/{}/{}/{}/".format(*stem.split("-", 3))
        lines += [f"lang: {lang}", f"date: {stem[:10]}", f"original: {address}", f"permalink: /{lang}{address}"]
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
    sources = set()
    for lang in (None, *LANGUAGES):
        (TRANSLATIONS / lang if lang else POSTS).mkdir(parents=True, exist_ok=True)
        convert_folder(SRC / lang if lang else SRC, lang, sources)
    # Remove posts whose Word file was deleted
    for post in [*POSTS.glob("*.html"), *TRANSLATIONS.glob("*/*.html")]:
        src = next((l[7:].strip() for l in front_matter(post) if l.startswith("source:")), None)
        if src and src not in sources:
            post.unlink()
            print(f"removed {post.relative_to(ROOT)} ({src} was deleted)")


def convert_folder(folder, lang, sources):
    for docx in sorted(folder.glob("*.docx")):
        if docx.name.startswith("~$"):   # Word's lock files
            continue
        if not NAME.match(docx.stem):
            print(f"::warning::Skipping {docx.name}: name it YYYY-MM-DD-short-title.docx")
            continue
        if lang and not (SRC / docx.name).exists():
            print(f"::warning::Skipping {lang}/{docx.name}: there is no English text with the same file name")
            continue
        sources.add(docx.relative_to(ROOT).as_posix())
        convert(docx, lang)


if __name__ == "__main__":
    sys.exit(main())
