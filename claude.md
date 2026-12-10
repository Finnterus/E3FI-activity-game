hello claude pookie

this is a entry level school project. use only simple css and html code. Make the code easily understandable.
Java scrpt should also be kept very simple

## Rules

- No comments in the code.
- Keep HTML, CSS and JavaScript as simple as possible, so beginners can read it.
- Build every page so it looks exactly like its mockup in `Mockups/`.

## Folder structure

```
E3FI-activity-game/
├── global.css        styles used by every page
├── images/           all pictures of the project
├── Mockups/          the designs every page is built from
├── startscreen/      start screen (index.html, style.css, script.js)
└── gamefield/        game field (index.html, style.css, script.js)
```

- Every page has its own folder with `index.html`, `style.css` and `script.js`.
- All pictures go into `images/`, even if only one page uses them. Never make an `images` folder inside a page folder.
- Styles that more than one page needs go into `global.css`. Styles only one page needs go into that page's `style.css`.

## How a page uses the shared files

Each page links `global.css` first and then its own `style.css`:

```html
<link rel="stylesheet" href="../global.css">
<link rel="stylesheet" href="style.css">
```

Pictures are loaded from the shared folder:

```html
<img src="../images/pencil.png" alt="">
```

Inside `global.css` the path is `images/...` (without `../`), because `global.css` is in the main folder.

## What is in global.css

- `--green`, `--yellow`, `--dark`: the three project colors. Use them with `var(--yellow)` instead of writing the color code again.
- `body`: green background with the pattern picture, centers the screen.
- `.screen`: a 16:9 box that every page puts its content into. It always fits into the browser window.
- `.button`: the look of a yellow button, including the hover animation (grows with `scale`).
- `.card`: the look of a yellow card.

`global.css` only says how things look. Where something sits (`position`, `left`, `top`), how big it is (`width`, `height`) and how it is turned (`transform: rotate`) belongs in the page's `style.css`.

Use `scale` for the hover animation, not `transform: scale()`, because `transform` is already used for rotating and would overwrite it.

## Sizes and positions (cqw)

Everything inside `.screen` is sized with the unit `cqw`. `1cqw` is 1% of the width of `.screen`, so the page scales like a PowerPoint slide.

How things are placed depends on the page:

- Pages with a clear layout in rows and columns (like `gamefield`) use `display: grid` and `display: flex` to place things. No `position: absolute`, `left` or `top` there, and no `cqw`: sizes of boxes are in `%`, text, borders and shadows in `px`.
- Pages where things lie scattered or overlap (like `startscreen`) use `position: absolute` with `left` and `top` in `cqw`.

To copy a position from a `.pptx` mockup: the slide is 12192000 units wide, so divide a value from the slide XML by 121920 to get `cqw`. Font sizes: `pt / 9.6 = cqw` (for example 28pt is 2.92cqw). Rotations in the XML are in 1/60000 degree.
