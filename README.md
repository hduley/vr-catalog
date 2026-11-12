# VR Experience Catalog

A filterable catalog of OptimaEd VR experiences, hosted on GitHub Pages.

## Files

- `index.html`: the catalog page. You'll rarely need to edit it. The one setting at the top of the script is `REQUEST_LINK` (see below).
- `experiences.js`: **all the experience content.** Edit this file to add or change experiences. It also holds the list of AI characters for the future Idea Builder.
- `images/`: experience thumbnails (16:9 JPGs, 800×450).

## Tabs

The site has four tabs: **Experiences**, **Locations**, and **3D Assets** (live), and **Idea Builder** (a "Coming soon" placeholder for now). Link straight to a tab with `?tab=locations`, `?tab=assets`, or `?tab=ideas`.

## Locations (`locations.js`)

One `{ ... }` block per VR room, with a screenshot in `images/locations/`. Fill `usedIn` with experience names (spelled exactly as in `experiences.js`) and they become clickable links that open that experience. Set `image: ""` when there's no screenshot yet. The card shows "Photo coming soon."

## 3D asset library (`assets.js`)

One line per asset: `["Name", "Category", "Subcategory", "Country", "Type", "search tags"]`.

- **Add an asset:** copy any line, change it, and commit.
- **Search tags** make things findable by ideas, not just names. "building materials", "Paris", and "civil rights" all work because of tags.
- **360° spheres** use the continent as the subcategory and the country in the 4th column. Spheres listed under "Location not set" still need those filled in.
- The asset list only loads when someone opens the 3D Assets tab, so the Experiences tab stays fast.
- Shareable links work here too, e.g. `…/vr-catalog/?tab=assets&aq=ocean`.

## Add or edit an experience

1. Open `experiences.js` on GitHub and click the pencil icon.
2. Copy any `{ ... },` block and paste it where you want the new entry.
3. Update the fields. The allowed values are listed at the top of the file. Spelling matters for `grades` and `subjects`.
4. Commit. The site updates in about a minute.

Tips:

- Leave `teacherLink: ""` empty until materials are ready. The button will show "coming soon."
- Leave `turnIn: ""` empty if there's no turn-in item. That section is hidden.
- Set `status: "In development"` to show a yellow badge on unfinished rooms.
- `reviewNote` is internal only and is never shown on the site.
- Watch the commas. Every block ends with `},` except the last one.

## Add thumbnails

Upload images to the `images/` folder, then set `image: "images/your-file.jpg"`. Use a 16:9 ratio, about 800×450 px, saved as JPG to keep the page fast. Without an image, the tile shows a colored banner based on the subject.

## "Request this experience" button

In `index.html`, find `const REQUEST_LINK = "";` near the top of the script and add a form link (for example, a Microsoft Form) or an email link like `"mailto:vr@optimaed.com"`. The button then appears next to Teacher materials in every experience. Email links automatically fill in the experience name as the subject.

## Publish on GitHub Pages (one-time setup)

1. Create a new repository, for example `vr-catalog`.
2. Upload `index.html`, `experiences.js`, and the `images` folder to the root of the repository.
3. Go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, and choose the `main` branch and the `/ (root)` folder.
4. The site will be live at `https://<your-username>.github.io/vr-catalog/`.

## Shareable links

Filters are saved in the URL, so you can send teachers a pre-filtered view. Examples:

- `…/vr-catalog/?grade=3-5&subject=Science`
- `…/vr-catalog/?open=exploring-oceans` opens one experience directly.
