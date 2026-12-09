# E3FI-activity-game

https://docs.google.com/document/d/1S7pdd6gkIFbXGd4znte3FhQoGhVoHDsdQ3ExJ2eHD4g/edit?usp=sharing

## Folder structure

```
E3FI-activity-game/
├── global.css        styles used by every page (colors, background, buttons, cards)
├── images/           all pictures of the project
├── Mockups/          the designs every page is built from
├── startscreen/      start screen
└── gamefield/        game field
```

- Every page has its own folder with `index.html`, `style.css` and `script.js`.
- All pictures go into `images/`. Pages load them with `../images/name.png`.
- Styles that more than one page needs go into `global.css`. Styles for only one page go into that page's `style.css`.
- Every page links both style files, `global.css` first:

```html
<link rel="stylesheet" href="../global.css">
<link rel="stylesheet" href="style.css">
```

More details are in `claude.md`.
