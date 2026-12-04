# Local Documents, PDFs & Graphics (`public/docs/`)

Place any PDF files, slide decks, presentation scripts, or infographics directly inside this `public/docs/` directory.

For example:
- `public/docs/presentation-en.pdf`
- `public/docs/presentation-uk.pdf`
- `public/docs/presentation-text-en.pdf`
- `public/docs/presentation-text-uk.pdf`
- `public/docs/infographic-en.png`
- `public/docs/application-package.pdf`

Then link them in `content/media-links.md` using paths starting with `/docs/...`, e.g.:

```markdown
## presentation
- en: /docs/presentation-en.pdf
- uk: /docs/presentation-uk.pdf
```

All files in `public/docs/` are automatically included in the static GitHub Pages export (`out/docs/`).
