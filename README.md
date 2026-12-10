# Ashley Sawicke’s portfolio

[Home](https://asawicke.github.io/ashley-portfolio/) · [About and résumé](https://asawicke.github.io/ashley-portfolio/about/) · [Projects](https://asawicke.github.io/ashley-portfolio/projects/) · [Contact](https://asawicke.github.io/ashley-portfolio/contact/) · [Original course submission](https://asawicke.github.io/ashley-portfolio/original/)

## Edit the site

| To change | Edit |
| --- | --- |
| Name, bio, email, LinkedIn or GitHub | `profile` in [src/content.mjs](src/content.mjs) |
| Portrait | Replace `public/media/ashley.webp`, or change `profile.portrait` to the relative path of a new square image. The page displays it as a circle. |
| Experience and résumé | `experience` and `education` in [src/content.mjs](src/content.mjs). The printable résumé uses the same entries. |
| A project, its tools, role or source link | Its entry in `projects` in [src/content.mjs](src/content.mjs) |
| Order on the Projects page | Move entries in `projects`. Keep their IDs stable to preserve links. |
| Home highlights | Set `featured` to three project IDs. The first gets the large preview and the other two appear below. |
| Background, accent, radius, or spacing | The variables at the top of [src/styles.css](src/styles.css), especially `--bg`, `--blue`, `--radius`, and `--gap` |
| Home card layout, About sidebar, headings, contact copy | `home()`, `about()`, `allProjects()` and `contact()` in [src/pages.mjs](src/pages.mjs) |
| Navigation, footer, or shared project cards | `layout()` and `card()` in [src/pages.mjs](src/pages.mjs) |

### Add a project

Copy one object in `projects` and give it a unique lowercase ID, such as `campus-map`. Write a short summary for the card, a paragraph about the problem in `story`, and what you actually did in `contribution`. Give it a context and a short list of technologies. For a screenshot, place the file under `public/media/`, set `art: 'image'`, `image: 'media/your-file.webp'`, and add descriptive `alt` text. Optional `links` use pairs like `[['View source', 'https://github.com/…']]`. The build creates both the card and its page at `projects/campus-map/`. To feature it on Home, replace one ID in `featured`.

### Preview and publish

Use Node 20 or newer. In your clone of **asawicke/ashley-portfolio**, pull the latest main branch, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. Saving an edit refreshes the preview. Use a phone-width window to check the cards. To see the printable résumé, open About, then select **Print / save PDF**.

Commit your source changes to `main`. Run `npm run deploy` from that same checkout with a GitHub account that can push to the repository. This rebuilds the HTML and publishes `dist/` to the existing `gh-pages` branch. GitHub's Pages deployment appears in the repository's Actions tab. Edit source files on `main`; the next build replaces generated pages. Keep `public/original/` in place so the class comparison link keeps working.

### How it fits together

The build runs once per change, generating real HTML for every page. Shared navigation, the résumé, contact links, and project text work with JavaScript disabled. Browser JavaScript adds copying the email address, switching the CarryOn preview, printing, and forwarding older section links. Contact opens the visitor’s mail app. The site has no submission database.
