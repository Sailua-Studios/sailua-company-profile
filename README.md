# Sailua Studios

A static, multipage site built with semantic HTML, Tailwind CSS v4, the official Tailwind Vite plugin and vanilla JavaScript. The build writes complete HTML for every URL. There is no application server, client router, CMS or runtime font service.

## Run locally

Use Node.js 24 with npm. Run these commands from the project root. Stop the development server with Ctrl+C before running the build in the same terminal.

```sh
npm install
npm run dev
npm run build
npm run preview
```

Vite prints the local URL for each server. On Windows installations that block PowerShell scripts, use `npm.cmd` in place of `npm`. Serve the contents of `dist/` at the domain root with directory indexes enabled. Keep the trailing slash routes. Use a web server to preview the site because asset URLs are root relative.

Run `npm test` to build and check page reachability, internal links and fragments, local asset references, titles, descriptions, headings, canonical URLs, structured data and sitemap membership.

For phone testing on a trusted local network, run `npm run phone` and open the printed Network URL on your phone. This serves the build on port 4173. Stop it with Ctrl+C and restart it after editing the site.

## Edit the site

The maintainable sources are in `site/`, `src/` and `public/assets/`. The small Node script in `site/generate.js` writes the root and nested `index.html` files, `public/robots.txt` and `public/sitemap.xml`. The dev and build commands regenerate these files. After changing a template or content during development, run `npm run generate` in another terminal. CSS and browser scripts use Vite live reload. Changes made directly to generated pages will be overwritten.

| File | What to edit |
| --- | --- |
| `site/data.js` | Studio details, disciplines, project and article metadata |
| `site/layout.js` | Shared navigation, footer, breadcrumbs, metadata and schema |
| `site/sections.js` | Homepage and reusable listings, filters, Studio Log and Split demonstration |
| `site/details.js` | Shared article and case study layout, metadata, sharing, related links and video |
| `site/cases.js` | Case studies, interactive profiles and project-specific media |
| `site/services.js` | Discipline and service pages |
| `site/journal.js` | Article sections keyed by slug and Journal search content |
| `site/studio.js` | Studio projects, Brief Room, About and Privacy |
| `site/inquiry.js` and `src/scripts/forms.js` | Form, budget options, validation and local draft |
| `src/styles/` | Theme tokens, type, responsive layout and component styles |
| `src/scripts/main.js` | Navigation, filters and event presets |
| `src/scripts/motion.js` and `src/styles/motion.css` | Homepage section settling, automatic and manual word changes, and section transitions |
| `src/scripts/scrollbar.js` | Transparent overlay scrollbar with a white thumb over the footer |
| `src/scripts/dither.js` | Local Canvas 2D crosshatch waves on card entry and activation, based on the settings in `uxpilot-effect.html` |
| `site/stickers.js` | Shared SVG signs for About and Services. Edit the wording options in `site/sections.js`. |
| `src/scripts/hero.js` and `src/scripts/particles.js` | Particle drift, pointer response, playback controls and desktop and mobile SVG fallbacks |
| `src/scripts/footer.js` | Scroll-driven blue pixels at the start of the footer |

Work, Expertise, Project index and About in the header and footer link to homepage sections. Journal and Start a Project have dedicated pages. The existing `/open-studio/` URL remains available for independent studio projects.

“What we do” combines `projects` in `site/data.js` with `studioProjects` in `site/sections.js`. Each project's `services` array supplies its labels and determines which filters match it. The Work page and studio archive use the same service filters. The Journal keeps its article categories.

The template files contain trusted editorial HTML. Escape special characters in new attributes and keep user input out of template strings. The inquiry script writes visitor input to a text area.

### Add work or an article

1. Add a unique slug and metadata in `site/data.js`. Use the service keys defined on the disciplines. Omit the project year if unknown.
2. For a case study, add an entry to `studies` in `site/cases.js`. Supply descriptive alt text and local 3:2 WebP files named `public/assets/projects/<slug>-720.webp` and `<slug>-1536.webp`. Check the crop on both layouts. Adapt the case sections and demonstration to the work.
3. For a Journal article, add sections in `site/journal.js` and set the date, reading time and relevant project and service in the metadata. The first entry is featured. Each article has one canonical URL.
4. Remove obsolete generated page directories when retiring a route. Vite discovers every project `index.html` during a build. Run `npm test` after edits. For an unfinished page use the `noindex: true` option on `page()` to keep it out of the sitemap.

## Identity and content status

- The header and favicon use the supplied `public/assets/brand/logo.svg`. The footer uses the original mark without its background in `public/assets/brand/logo-transparent.svg`. Both paths are configured in `site/data.js`.
- The site uses local Plus Jakarta Sans and primary blue `#001aff`. The hero, footer and interface share `--color-accent` in `src/styles/base.css`. The static SVG fallbacks also use this blue in `site/generate.js` and `public/assets/brand/pixels.svg`. Font licences accompany the files in `public/assets/fonts/`.
- The owner supplied `hello@sailuastudios.com` and `@sailuastudios`. The footer uses Instagram, YouTube and X URLs derived from that handle. Review the external destinations before deployment.
- Trek and Pace are fictional concepts, explicitly labeled and excluded from indexing. The mountain interface, runner and Tide Study wave are generated concept images. The silent Pace title edit, Split broadcast prototype and elevation comparison were made for this site. No client relationship or production results are implied. Replace or supplement with approved portfolio work when available.
- The Brief Room cites the inquiry requirement in the studio's own redesign brief. The Studio Log records the Split prototype. The five original Journal articles use the site creation date. Review editorial dates, service wording, illustrative USD budget ranges and privacy text before publishing.
- The canonical host is `https://www.sailuastudios.com`. Change `studio.origin` once if the deployment domain changes.

## Services animation

The hero and the single services list use the same live line renderer in `src/scripts/hero.js` and `particles.js`. The services canvas tints the lines pale blue. Each scene pauses independently offscreen or via its own pause button. Reduced motion shows a still frame.

## Inquiry and accessibility

The form validates fields locally. Review brief builds plain text, and Copy brief uses the clipboard when available with a manual selection fallback. The file input includes just the filename as a reminder. Visitors can email the studio directly and attach files in their mail client. No submission, upload, storage or delivery confirmation is implemented. A future form service would require server-side validation, upload handling and a privacy review.

Core navigation, work, services, articles, contact links and native video controls remain usable without JavaScript. The mobile menu, filters, About wording options, Split presets and draft builder progressively enhance the HTML. Visitors can click a sign or its word, or use Enter or Space, to cycle through the alternatives. Touch scrolling uses native momentum without section snapping. Reduced motion disables mouse-wheel easing, animated reveals and animated word changes.

For a manual check, tab through the skip link and navigation, dismiss the mobile menu with Escape, switch every filter, compare Trek profiles, play Pace and change the Split race. Try the inquiry links from a service, test empty fields and a local attachment, then edit a reviewed brief and check that the stale draft disappears. Check narrow layouts at 320px, tablet layouts around 768px and wide screens. Test with actual devices and assistive technology before making a formal accessibility claim.
