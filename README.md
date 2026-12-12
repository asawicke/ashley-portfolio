# Ashley Sawicke’s portfolio

[Home and experience](https://asawicke.github.io/ashley-portfolio/) · [About](https://asawicke.github.io/ashley-portfolio/about/) · [Projects](https://asawicke.github.io/ashley-portfolio/projects/) · [Contact](https://asawicke.github.io/ashley-portfolio/contact/) · [Original class submission](https://asawicke.github.io/ashley-portfolio/original/)

## Make an edit

| I want to change… | Where to edit |
| --- | --- |
| My welcome, Letterboxd, contact message, timeline, music, films or causes | [src/personal.mjs](src/personal.mjs). Update the films list with a title, year, poster filename and Letterboxd URL. Put the poster in `public/media/`. |
| Email, professional bio, portrait or social accounts | `profile` in [src/content.mjs](src/content.mjs). The portrait is a square image displayed as a circle. |
| Résumé PDF | Replace [public/media/Ashley-Sawicke-Resume.pdf](public/media/Ashley-Sawicke-Resume.pdf) with the new PDF using the same name. The View Resume PDF buttons on Home and About open this file. |
| Work experience, education or skills shown on Home and About | Edit `experience` and `education` in [src/content.mjs](src/content.mjs). These are independent of the PDF. Related project links live in `experiencePanel()` in [src/pages.mjs](src/pages.mjs). |
| Project description, tools, date or status | Edit the project's entry in [src/content.mjs](src/content.mjs). Set `date` to a four-digit year or `In progress`. It appears on cards and project pages. |
| Order of projects or featured cards on Home | Reorder `projects` or change the three IDs in `featured`. Keep existing project IDs so bookmarked URLs still work. |
| Palette, typography, spacing or responsive layout | [src/styles.css](src/styles.css). Light and dark color variables are at the top. The Home, About and Contact layout rules are grouped below. |
| Illustrated logo, pomegranate or Contact artwork | The three SVG files in [public/media](public/media). Album covers and charts are in the same folder. |
| Navigation, interests list or page layout | [src/pages.mjs](src/pages.mjs). Each main page has a named function. The shared header and footer are in `layout()`. |
| Theme sweep or email copying | [src/interactions.js](src/interactions.js). The theme defaults to light, remembers a visitor’s selection and respects reduced motion. |

## Add a project

Copy an entry in `projects` and give it a unique lowercase ID such as `campus-map`. Write a short summary, the problem and context in `story`, and your own contribution. Include a date or status. To use a screenshot, place it in `public/media/` and set the entry’s `art` to `image`, its `image` to `media/your-file.webp`, and its `alt` to a short description. Add optional links as pairs such as `[['View source', 'https://github.com/…']]`. Building creates a card and an individual page with a stable URL.

## Preview and publish

From your clone of this repository, pull the latest `main` and run the following with Node 20 or newer.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal. Check your edit at both laptop and phone widths. Use the sun or moon beside the navigation to preview both themes.

Commit your edits to `main`. Run `npm run deploy` with a GitHub account that can push here. It rebuilds the site into `dist/` and publishes the generated pages to `gh-pages`. The deployment appears in GitHub Actions. Keep `public/original/` for your class comparison link.
