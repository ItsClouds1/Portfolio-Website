# Portfolio Worklog

## v0.0 - Setup

### Development environment

- Installed Node.js 26.15.1 (LTS). An LTS release gives long-term support and stays within the range Astro requires.
- Installed the GitHub CLI 2.108.0, alongside Git 2.56.1, and set Git to authenticate through it, so repository creation and pushes share one login.

### Astro project

- Scaffolded the project with Astro 7.5.5 from its minimal template. Starting nearly empty keeps every layout and style decision deliberate, with no starter code to remove later.
- Named the package `portfolio-website`.
- Confirmed the development server responds at http://localhost:4321.

### Git ignore rules

- Kept the entries Astro provides and extended them to cover every log file, every environment file variant, and Windows system files.
- Kept personal, machine-specific exclusions in `.git/info/exclude` instead, so the shared rules only hold what applies to everyone. That file is never pushed, so it has to be set up again in each new clone.
- The repository is public, so these rules were in place before the first commit.

### Worklog

- Added this file to record each version's work and the reasoning behind it, updated with every commit.

### Repository and branches

- Created a public GitHub repository and pushed the initial setup to `main`.
- Split work across two branches: `main` for reviewed versions and `dev` for development. This keeps `main` stable and makes each version easy to find.

### README and Node version file

- Replaced the starter README with the project's requirements, setup steps, and branch rules.
- Pinned the exact Node.js version in `.nvmrc` so every device runs the same one.

### Version review

- Reviewed the setup, merged `dev` into `main`, and tagged the result `v0.0`. An annotated tag marks the exact commit that was reviewed.

### Next Steps

- Build v0.1, the plain home page.
- Replace the starter page title in v0.1. The starter icon will be replaced once a design is ready.
- Prepare each additional development device before working on it:
  - Install Git, the Node.js version in `.nvmrc`, and the GitHub CLI.
  - Set the Git name and email, run `gh auth login`, then run `gh auth setup-git`.
  - On a shared external drive, add the project folder to Git's `safe.directory` list, since Git sees the folder as owned by another user.
  - In a fresh clone, add personal exclusions to `.git/info/exclude`.

## v0.1 - Home Page

### Development toolbar

- Turned off the Astro development toolbar in `astro.config.mjs` so the local site matches what visitors see. It was never part of the production build.
- Kept the default address, http://localhost:4321, as the only one the project uses.

### Global CSS

- Added `src/styles/global.css` with a small reset, a system font stack, and variables for every color, spacing step, and font size. Later visual changes can then be made in one place.
- Kept the colors to flat grays, since this version is about structure. The color palette comes later.
- Shaded boxes by nesting depth instead of outlining them. The area behind the sections is a light gray. On top of it, the outer box is the darkest gray and each box inside it is a step lighter. Every margin and padding is then visible at a glance, which makes spacing easy to judge before the final design. Each depth has its own variable.
- Used `clamp()` for font sizes and page spacing so they scale smoothly between screen sizes, which keeps the number of breakpoints at two.
- Stored each breakpoint as a variable for reference only, because CSS variables do not work inside `@media` conditions.

### Base layout

- Added one layout for every page, so the page title format, metadata, and global styles are set in a single place.
- Made the page a flex column where the content area takes the remaining height. The footer stays at the bottom on short pages without any fixed header or footer heights.
- Let the header, page sections, and footer touch, with no white gaps between them. Spacing comes from the padding inside each section, so the page reads as one continuous surface. They all show one shared background color, because separate backgrounds left a faint line where two sections met at some display scaling settings.
- Limited the whole page to 1440px and centered it, with plain white on both sides. Every section then shares the same edges, and nothing stretches too wide on a monitor.

### Header area

- Built the header as two full-width rows: the site name on top, and a shorter navigation row below it.
- Made the full site title a link to the home page, which is where visitors expect it to lead.
- Used a three-column grid for the navigation row. The equal side columns reserve space for scroll buttons, which will only be needed once there are more tabs.
- Gave the navigation bar the same color as the content area through one shared variable, with a line between them. They read as one surface but stay clearly separated. Each tab is only as wide as its text plus padding, and turns white on hover, so the highlight is what marks it as a button.
- Kept the title row white, so it reads as separate from the navigation and content below it.
- Marked the current tab with `aria-current="page"` and styled it from that attribute, so what is shown and what screen readers announce always match.

### Footer area

- Added GitHub and LinkedIn links that open in a new tab with `rel="noopener noreferrer"`, so the opened site gets no access to this one.
- Styled the links as plain text, since they lead to other sites and are not page controls like the navigation tabs. They underline on hover to show they can be clicked.
- Centered the links with the copyright line below them. The same layout works at every width, so the footer needs no breakpoints.

### Home and projects pages

- Replaced the starter page with the home page at `/`. Its main heading is visually hidden, because the header already shows the site title, while screen readers and search engines still need a page title in the content.
- Kept the home page at `/` instead of moving it to `/home`. The root is the address people type and share, so a separate home address would only add a redirect.
- Added a stub page at `/projects` so the navigation works before the project list exists.

### Image section

- Added labeled placeholder boxes for the main image and the avatar, so their size and position can be judged before the real images exist.
- Gave the image a fluid height and the avatar a fluid square size, so both scale with the screen without extra breakpoints.
- Doubled the avatar box so it is the focus of the section, and raised the image height so the box still has space around it.
- Removed the whole section from the page for now. Empty placeholders push the real content down, especially on phones, and would look unfinished if this version were published. It will return once the images are ready.

### About Me section

- Added the section with placeholder text that says the introduction is still to come.
- Gave it the ID `about-me` so it can be linked to directly. A scroll offset cancels out the box padding, so the link lands on the heading itself whenever the page is long enough to scroll.
- Limited the text width to about 65 characters per line, which keeps it readable on wide screens.

### Skills data

- Stored the skills in `src/data/skills.yaml`, separate from the page, so the list can be updated without touching any markup.
- Loaded the file through an Astro content collection with a schema. A missing title or a wrongly shaped section now stops the build with a clear message instead of showing up as a broken page.
- Gave each section an order number, because Astro does not guarantee the order of collection entries.

### Skills section

- Rendered every section, category, and item from the skills file, with nothing repeated in the markup.
- Kept the gap below the heading small, so it reads as part of the content under it.
- Stacked the three sections at every width, all aligned to the left.
- Made each section foldable with the browser's built-in `<details>` element, so no scripts are needed and keyboard and screen reader support come with it. Programming Languages starts open as a preview and the two longer sections start closed, which keeps the page short on phones.
- Gave sections, categories, and tags their own shade, following the nesting depth. Filled boxes separate the categories clearly without the clutter of an outline on every layer.
- Placed the categories in CSS columns that fit the space available, from one on phones to several on wide screens. The reading order goes down each column, then on to the next one.

### Changes after review

The layout was reviewed in the browser and adjusted in rounds. These are the changes and the reasons for them.

- **Boxes:** outlines around categories were removed, then replaced with filled shades. The outlines added clutter, but the categories still needed separating.
- **Spacing:** the gaps between categories and below the Skills heading were reduced so related content sits together.
- **Avatar:** the box was doubled in size, and its label shortened to "Me".
- **Header:** the title grew from a short name to the full site title. The navigation went through a full-width version with stretched tabs, which looked heavy, and settled on one flat bar with tabs sized to their text.
- **Section gaps:** white gaps between the page sections were tried and removed, because they broke the page into separate pieces.
- **Footer:** the links and copyright were centered, and the links changed from boxes to plain text.
- **Skills layout:** the sections first wrapped side by side on wide screens. Two dense groups next to each other were hard to scan, so they are now stacked and use the full width.
- **Current tab:** it is now only bold, not bold and underlined. One signal is enough, and underlines are left for links.
- **Page width:** the image and gray section backgrounds used to reach the screen edges while the navigation stopped at 1440px. Everything now stops at the same width.
- **Page titles:** every page now uses the same pattern, with the site name first and the page name after it.
- **Programming languages:** the list now sits in the same light box as the other categories, without a title, so all three sections look consistent.
- **Table of contents:** a clickable list of sections was considered to cut down on scrolling on phones. It is saved for the modernized design, where it can be planned with the rest of the navigation.
- **Foldable skills:** the sections were always fully shown at first. On phones that made a very long page, so they can now be opened and closed.
- **Category layout:** categories were in a grid, where a short one stretched to match a long one beside it and left empty space. Columns let short categories stack closely.
- **Navigation color:** the bar was a lighter gray than the content. It now matches, and a line does the separating instead.
- **Footer gap:** the section and footer padding added up to a double gap, so the extra padding was removed. The footer was also tried directly below the content, but on short pages it ended up in the middle of the screen, so it went back to the bottom.
- **Programming languages alignment:** the section was centered while the other two were on the left. It moved to the left so the titles and arrows line up.
- **Counts:** each section title briefly showed how many items it held. The number added little and wrapped onto a second line on phones, so it was removed.
- **Lighter background:** the navigation and content area changed from the darkest gray to a light gray, which makes the page feel less heavy and lets the boxes stand out. A nearly white shade was tried first, but it was hard to tell apart from the white header and page edges.

### Checks

- Built the layout mobile first, with base styles for phones and wider layouts added on top.
- Checked it at phone (375px), half-screen (768px), laptop (1440px), and monitor (1920px) widths, plus 320px and 2560px as extremes. Nothing scrolls sideways at any of them.
- Confirmed the skills sections open and close with both mouse and keyboard, and that the production build finishes without warnings.
- Ran these checks in Microsoft Edge. Other browsers and physical phones are still to be tried.

### Next Steps

- v0.2: publish the current site on Netlify by connecting the GitHub repository and deploying from `main`.
- v0.3: build the projects page, with a project schema, a list, and search. Only projects that have their own page will get a link.
- Later: the image and avatar section, the table of contents, a site icon, the real introduction text, and the final color palette.

## v0.1.1 - Pre-deploy Review

The whole project was reviewed before publishing it. Each fix below was made on its own.

### Line endings

- Added `.gitattributes` so every text file uses the same line endings on every device. They previously depended on each computer's Git settings, which can make unchanged files show up as changed.

### Copyright year

- Changed the footer from a typed year to a range that ends in the year of the latest build. The typed one was already out of date. Setting it during the build keeps the page free of scripts.

### Projects link

- Changed the navigation link from `/projects` to `/projects/`, which is the address of the built page. Hosts such as Netlify forward one to the other, so the old link cost an extra request on every click.

### Component props

- Declared the values that the tag list and the base layout accept, as the Astro documentation recommends. A page without a title is now reported as an error instead of showing "undefined" in the browser tab.
- TypeScript stays limited to the content schema and component props.

### Package details

- Set the package version to match the version tags, which it had fallen behind.
- Marked the package as private, so it cannot be published to npm by accident.

### Type check

- Added `npm run check`, which checks the types in every Astro and TypeScript file. The build does not do this, so type errors could go unnoticed.
- Installed the two packages it needs as development dependencies, since the site itself does not use them.

### Astro update

- Updated Astro from 7.5.5 to 7.5.8 to pick up the latest patches.
- Left the remaining `npm audit` warnings in place. They are in packages Astro depends on, and nothing from them is part of the built site. The suggested automatic fix would move the project back to Astro 5.

### Section labels

- Labeled the About Me and Skills sections from their own headings, so screen readers announce exactly what is shown on the page.
- Changed the wrapper around About Me to a plain container. It was a section inside a section, announced under a slightly different name.

### CSS cleanup

- Moved the padding shared by the page sections into one class, since the same rule was written in three files.
- Removed the width limit and centering from the content wrapper. The page body already sets both, so they had no effect.
- Gathered the body styles in `global.css`. They were split between two files, which made them harder to follow.

### Text size on iPhones

- Added the prefixed version of the text size rule, which Safari on iPhones needs. Without it, text can grow when the phone is turned sideways. This still needs to be confirmed on a physical phone.

### Starter leftovers and ignore rules

- Removed the editor launch file that came with the template, because it only repeated `npm run dev`.
- Merged ignore rules that were already covered by broader ones, and added the local folder Netlify creates ahead of deployment.

### Skill names

- Matched several names to their official spelling: Pthreads, pytest, unittest, SQLite, and LsiModel.
- Added the company name to Unifi and Bolt, since other well-known products share those names.

### README

- Added the commands for checking, building, and previewing the site, which were missing.

### Checks

- The type check reports no errors, and the production build finishes without warnings.
- Repeated the v0.1 layout checks on the built site at the same six widths, in Microsoft Edge. Nothing scrolls sideways, and the layout is unchanged apart from one extra line of tags where the longer skill names wrap.

### Next Steps

- v0.2: publish the site on Netlify. Before it goes live, replace the placeholder introduction and the starter icon, and add a page for addresses that do not exist.
- v0.3: build the projects page, with a project schema, a list, and search.
- Confirm the text size rule on a physical iPhone once the site is published.
- Add a license later if the code should be open for reuse. There is none for now.
