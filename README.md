# ardabayyram.github.io

Personal website of Arda Bayram, published with GitHub Pages at https://ardabayyram.github.io.

## Files

- `index.html`: all page content.
- `styles.css`: layout and typography.
- `site.js`: draws the timeline bars and loads the YouTube player when the demo video is played.
- `img/`: screenshots in WebP format, two widths each.
- `fonts/`: Archivo, under the SIL Open Font License in `fonts/OFL.txt`.
- `cv.pdf` and `portfolio.pdf`: the CV and the portfolio without the phone number.
- `og.png`: the preview image shown when the link is shared.

## Updating the timeline

Each timeline row in `index.html` is a link with `data-start` and `data-end` in `YYYY-MM` form. Both months are included, so `data-start="2026-07" data-end="2026-08"` covers July and August. Use `data-end="present"` for ongoing work, and the bar will end at today's date. The visible dates are in the row's `dates` element, so change both together.
