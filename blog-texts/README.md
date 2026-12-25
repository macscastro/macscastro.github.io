# Blog texts

Put each blog post here as a Word file. When you push, GitHub turns it into a post
on the blog (this takes a minute or two). The Word files themselves are not published.

**File name:** `YYYY-MM-DD-short-title.docx`, for example `2026-12-14-deep-history-of-the-americas.docx`.
The date is the post's date; the short title (lowercase, hyphens, no spaces or accents)
becomes the web address: `macscastro.github.io/blog/2026/12/14/deep-history-of-the-americas/`.

**Title:** write it as the first line and give it Word's *Title* style (or *Heading 1*).

**Inside the text:** headings, bold, italics, links, lists, tables, footnotes and images
are all carried over. Section headings are fitted under the title automatically.
There is no need to add a license note: every post gets one.

**Changing a post:** edit the Word file and push again. **Removing a post:** delete the Word file.

**Translations:** put the Spanish text in `es/` and the Portuguese one in `pt/`, with exactly the
same file name as the English text. A post without a translation still appears on the Spanish
and Portuguese blog pages, in English and marked as such. Translations use the cover image of the
English post; for a translated caption, add `image_alt:` and `image_caption:` lines to the post's
file in `_translations/`. The feed has the English posts only.

**DOI:** once Rogue Scholar gives a post a DOI, open the post's file in `_posts/`
and add a line `doi: "10.59350/..."` below `title:` at the top. It is kept when the post is rebuilt.
