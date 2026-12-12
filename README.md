# thobes.pro

Plain HTML, CSS and JavaScript with no build step. Deployed by Netlify from this repository (github.com/Thobes2/thobespro): every push to `main` goes live on thobes.pro within a minute or so. To roll back, open Netlify → Deploys and publish an earlier deploy.

```
index.html                  the whole site: content, styles, script
favicon.svg                 bomb icon for the browser tab (turns white when the browser is in dark mode)
favicon.ico                 the same bomb for browsers that don't use SVG icons
apple-touch-icon.png        the bomb for phone home screens and bookmarks
og-image.png                the picture shown when the site is shared in texts and on social media (1200 × 630, the opening scene)
og-paint.png                the picture shown when thobes.pro/paint is shared (the Thobes Paint folder icon, no words)
paint/index.html            the share link for Thobes Paint: carries its own preview, then opens /#paint
fonts/ChicagoFLF.woff2      the Chicago font (the .ttf is a fallback)
fonts/ChicagoFLF-LICENSE.txt  public-domain statement from the designer, Robin Casady
audio/                      the radio's MP3s
video/tv.mp4                the clip on the big TV in the opening scene (video/tv-poster.jpg is its still)
library.js                  backup Library entries, used only if the Google Sheet can't be reached
```

## Editing

Everything you'd normally change is in `index.html`. You never need to touch the script.

- **About** is a plain window: edit the text inside `<section … id="about">`.
- **Writing** is a two-pane browser: the titles are listed on the left, and the selected piece shows on the right with its picture, short comment, longer description, publication and an Open button. Each piece is one `<li>` in `<ul class="dir">` with `data-art`, `data-href`, `data-comment`, `data-pub`, optional `data-desc`, and the title in `<span class="item">`. The pictures are one-bit PNGs in `art/writing/`, 272 × 153 pixels (16:9), drawn in the style of the opening scene and shown at twice their size. Click selects, double-click (or tap again on a phone, or Enter, or Open) opens. On phones the list sits above the details.
- **Projects / Video** are Finder-style lists. Each row is one item:
  `<tr><td><a href="https://…">Title</a></td><td>Comment</td><td>EXO</td></tr>`
  Use `<span>` instead of `<a>` for something with no link yet. Item counts, sorting, the selection strip and the Open button are all automatic. The first row, `<tr class="overview">`, is the section's Overview file: it stays pinned at the top, opens selected, and its text (the middle cell) shows in the strip at the foot of the window. The strip shows a row's comment; to keep a short comment in the list but a longer description in the strip, add it to the row as `<tr data-desc="Longer description">` (the Overview row works the same way). Most Writing rows are set up like this.
- **Library.** A simple journal: each entry's name in bold with its text below, one after another. Entries are short texts of 100 words or fewer. They come from the Google Sheet **Thobes Library** in your Drive (https://docs.google.com/spreadsheets/d/1HSgbUTVosFLs7ht6SAEB8vFZZFXNH_RcSu9lPh8ilEM/edit), so there's nothing to upload: add a row in the sheet and it's on the site the next time the page loads. Columns: **Name** and **Description** (the **Words** column counts itself and turns red past 100; the site ignores it). Entries appear in the same order as the sheet; blank rows are skipped. The sheet must stay shared as "Anyone with the link can view". Its CSV address (`/gviz/tq?tqx=out:csv&sheet=Library`) is in `data-sheet` on the Library `<section>` in `index.html`; keep the tab named Library and the header names as they are. If the sheet can't be reached, the entries in `library.js` are shown instead. Line breaks typed in a cell (Alt+Enter) are kept. Old links to `#ideas` go to the Library.
- **Connect menu.** Find `CONNECT`. Give each item an `href`. Items without one appear greyed out and can't be clicked.
- **Radio.** Find `RADIO`. Each `<li>` in the playlist is one track; its `data-src` points at a file in the `audio/` folder. Play starts from a random track, plays through in order and loops; Next skips. The artist and licence credit on the `<ol>` show under the track title while it plays. Nothing downloads until someone presses Play.
  When `data-feed` on `<ol id="radio-playlist">` holds the web-app address of the "Thobes Radio" Apps Script project (script.google.com), the station plays the MP3s in the Google Drive folder **Thobes Radio** (https://drive.google.com/drive/folders/1780iIjtNkTL42Jrb810PPeSoH4mCABwn) in file-name order. Drive won't let other sites play its files, so the script also hands each song to the site (`…/exec?id=…`, only files inside that folder). Name files `Artist - Title.mp3`; a number in front (`01 Artist - Title.mp3`) sets the order and isn't shown, and tags in [square brackets] are dropped. The script's code is kept in `radio-script/Code.gs`. The `<li>` list is the backup, used if no feed is set, the feed can't be reached, or Drive won't serve the songs. The current playlist is nine tracks in `audio/` (128 kbps MP3s): 夜をひとつ越えて, Samba na Areia and Seaside Boulevard, then Jolie's Cheri (Instrumental), Wally Badarou's Endless Race, Tommy De Chirico's Tuxedo Dance, René Roussel's Caramel, Yukihiro Takahashi's Mirrormaniac and Tatsuro Yamashita's Cosmic Surfin'. A `data-artist` on an `<li>` shows that artist under the title while it plays. To add a track, put the MP3 in `audio/` and add an `<li>` for it.
- **Thobes Paint.** The folder at the top right of the opening scene opens a folder window (`#thobes-paint`) with the Thobes Paint app (`#paint`) and its Gallery (`#gallery`). Guests draw on a 384 × 256 black-and-white page with a pencil, brush, spray can, paint bucket, eraser, lines, boxes and ovals, 20 fill patterns and 5 sizes (the size sets the pencil, brush, line and outline thickness); Undo goes back 40 steps, Download saves the drawing as a PNG (twice its size, pixels kept sharp), and the drawing is kept in the visitor's browser between visits. Post… sends it to the Gallery, with an optional title and signature (drawings without a title show as Untitled). Drawings are saved by the **Thobes Gallery** Apps Script (its code is in `gallery-script/Code.gs`) as PNG files in the Google Drive folder **Thobes Gallery** (https://drive.google.com/drive/folders/1L4-7zRW7pIzO7qQl6M0Z14jYQyYP5mXT); the script's web-app address goes in `data-feed` on the Gallery `<section>`. Posts appear right away, newest first. To take one down, delete its file in that folder. The script accepts at most 30 posts in any 10 minutes.

## Links

Each section has its own address: `thobes.pro/#about`, `#writing`, `#projects`, `#video`, `#library`. Without an address you land on the opening scene. Back and Forward work as usual.

- **Welcome window.** Find `WELCOME`. It pops up once per visit on the opening scene and types its message out. To change the words, edit the sentences on the `welcome-text` line: `data-text` is the greeting that gets typed, and the plain sentence before it is what screen readers hear first. "Play some tunes" opens Thobes Radio and starts playing. "Some Coffee?" types a second message, `data-coffee` ("You have had one coffee. Ready to peruse?"), with "Yes" and "Totally", and either one closes the window.

## The opening scene

The opening picture isn't an image file. The script (`drawGrandPenthouse`) draws it at the visitor's screen size: a great room at night behind a wall of glass, a curved white sectional around a glass table, palms, a control console, and the city across the bay under a full moon. Wide screens show more of the room and nothing is stretched; on phones the view shifts toward the TV. It looks the same on every visit.

The TV screen is left see-through, and `video/tv.mp4` plays behind it in full colour: a 14-second seamless loop of liquid periwinkle, mint and pink bands, muted. To show something else, replace that file with any MP4 (H.264) of roughly 16:9, and replace `video/tv-poster.jpg` with a still from it. Visitors who've asked their device to reduce motion see the still instead.

The earlier, smaller penthouse is still in the file. To bring it back, find `const SCENE = drawGrandPenthouse;` and change it to `drawPenthouse`; the TV and its video then go away.
