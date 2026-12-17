# munkachy/sbp: St. Bernard Preparatory School website (GitHub Pages)

A static copy of www.stbernardprep.com (now on the SPRX CMS by Interactive Schools), to be served free from GitHub Pages.
Preview: https://munkachy.github.io/sbp/ (Pages serves branch `main`, root folder). So far only the **front page** is built.
Plain HTML, CSS and JS: no build step, no libraries. All paths are **relative**, so the same files work under `/sbp/`
now and at the domain root later (the one exception is `404.html`, see "Going live").

| Path | What |
|---|---|
| `index.html` | The front page, **sealed** (see "Password"). The "Read More" panels are `<dialog>`s in the page. Bump `?v=N` on site.css / site.js when they change |
| `locked/`, `tools/lock.py`, `assets/lock.js` | The password lock: sealed pages, the tool that seals and opens them, the browser side |
| `assets/site.css` | All styles. Colors in `:root`. Breakpoints 64em (tablet) and 48em (phone) |
| `assets/site.js` | Menu, Festivals list, background-video pause, virtual tour player, side-scroller arrows, panels |
| `assets/fonts.css` | The school's Adobe Fonts, Gyst and Interstate (see Fonts). Link it before site.css on every page |
| `images/` | Photos, re-saved from the originals on stbernardprep.com (`/userfiles/bernardpsmvc/images/...`); `og.jpg` is the picture shown when the link is shared |
| `video/` | `hero-720.mp4` / `hero-1080.mp4` (28 s loop, no sound), `tour-720.mp4` / `tour-1080.mp4` (the 6-minute "Heart of St. Bernard Prep" virtual tour). The **current** site's home page also plays `hero-1080.mp4` (background montage) and `tour-1080.mp4` (Virtual Tour "Play Video") from here, in place of Vimeo (29 Oct 2026), so keep these paths |
| `robots.txt`, `sitemap.xml`, `404.html` | See "Going live" |
| `embed/` | Sections of the **current** site served from here: the calendar (see "Calendar"), the tuition page (see "Sections"), job openings (see "Job Openings"), the faculty directory (see "Faculty directory") |
| `new/` | **The proposed new design** (its `index.html` is sealed too) (https://munkachy.github.io/sbp/new/): `index.html`, `new.css`, `new.js`, sharing `../images`, `../video` and `../assets/fonts.css`. Photos for it are `images/n-*.jpg`, re-saved from the school's inner pages. Every fact on it comes from stbernardprep.com pages; keep it that way |

## The new design's look (`new/`, Nov 2026)

`new/new.css` follows the **St. Bernard Brand Guide (9.10.2024)**, the same as the abbey site (munkachy/newmonksite): navy #004069,
gold #D8B95C, white background (#FEFEFE, bands #F5F7F9), Libre Baskerville headings and Noto Sans text from Google Fonts (`@import` at the
top of new.css), so the new design no longer uses Gyst and Interstate. The current site (`index.html`, `assets/`) is unchanged.
The guide's logos, cut from its PDF (tools in munkachy/newmonksite `_notes/tools/brand/`), are in `images/brand/`: the header shows the
official cross, the name, and the abbey's crest (`images/abbey-crest.png`) on the right; the page ends with a gold rule between the cross
and the crest; the footer opens with a colophon (cross, "St. Bernard Abbey & Preparatory School", Ora et labora, crest); the four path cards
carry the cross and the abbey card the crest. Those last pieces are in the sealed `new/index.html` (opened and resealed with the
password on 9 Nov 2026; `new.css?v=5`). The user supplied the password in chat; it is still never written into the repo.

## Password

The preview is locked with a password (the user, 28 Oct 2026; the user knows it, never write it into the repo).
`index.html` and `new/index.html` in the repo are only lock pages; the real pages are AES-GCM sealed in `locked/`
(PBKDF2-SHA256, 600,000 rounds, same scheme as the psalter vault). The browser asks once, then remembers the key.
The password lives in `~/.sbp-pw` (one line, `chmod 600`), never typed into a command.
To edit a page: `SBP_PASSWORD="$(cat ~/.sbp-pw)" python3 tools/lock.py open SCRATCH`, edit `SCRATCH/index.html` or
`SCRATCH/new/index.html`, then `SBP_PASSWORD="$(cat ~/.sbp-pw)" python3 tools/lock.py seal SCRATCH` (writes `locked/` and the lock pages).
Never commit the readable pages. A new page joins `PAGES` in `tools/lock.py`. Images, video, CSS and JS are not sealed.

## Calendar (for the current site)

The SPRX CMS strips scripts written into a page but keeps `<script src>` tags. So the whole calendar lives in
`embed/calendar.js` (events, styles, everything), served by GitHub Pages, and the CMS page
(www.stbernardprep.com/parent-portal/calendar) holds only this, pasted once in Source mode:

    <div class="sbp" id="sbp-calendar"><p>Loading the school calendar…</p></div>
    <script src="https://munkachy.github.io/sbp/embed/calendar.js" defer></script>

The script draws into that div: toolbar (Month/List, Add all, filters), three "Coming up" cards, month grid or list,
days off. Styled like the tuition page's `#sbp-tuition` block; the page supplies its own title, so no heading.
**The events are the list at the top of `embed/calendar.js`.** To change one: edit it, test, commit, push; the live
site picks it up within about 10 minutes (Pages cache). No sports events (Rachael, 28 Oct 2026).
Test: open the live page in Playwright, put the snippet into `.content-wrap`, and route the script URL to the local
file. When the site moves to a school GitHub account, the script URL changes and the CMS snippet must be updated once.

## Sections (for the current site)

`embed/embed.js` fills any CMS box whose id starts `sbp-embed-` with the matching file from `embed/`
(`sbp-embed-tuition` gets `embed/tuition.html`). It fetches with `cache: no-cache`, so an edit shows on the next page
load. If the fetch fails the box keeps its own text, so give that text a phone number. In place now:
www.stbernardprep.com/admissions/tuition-financial-aid holds only

    <div class="sbp" id="sbp-embed-tuition"><p>Loading tuition and financial aid… If this doesn’t appear, call the Business Office at (256) 255-5830.</p></div>
    <script src="https://munkachy.github.io/sbp/embed/embed.js" defer></script>

`embed/tuition.html` is that page's whole body (video, FACTS text, the `#sbp-tuition` CHOOSE Act and rates block),
taken from the live page on 29 Oct 2026. Its video and the testimonial boxes (`embed/video-NAME.html`, one per
`video/testimonial-NAME.mp4` + `.jpg` still; `embed/testimonials.html` shows all four) replace Vimeo, which the school
is dropping. Vimeo blocks downloads from cloud sessions; the school sends originals through a shared Google Drive folder.
Testimonials: crf 25, `-maxrate 2000k -bufsize 4000k`, aac 96k; still = the name-card frame, 1280 wide, `-q:v 4`. Pages behind Cloudflare hide email addresses ("[email protected]",
`/cdn-cgi/l/email-protection`), so when copying from the live site, decode them back to plain `mailto:` links.
Test: open the live page in Playwright, swap the content for the snippet, route the two GitHub URLs to local files,
and compare the text with the live page.

## Job Openings (for the current site, Dec 2026)

`embed/jobs.html` is the Job Openings page's whole body, loaded by `embed/embed.js` into a box with id `sbp-embed-jobs`
(same as the tuition page). One `<article>` per opening: facts, a short summary, a button to the full description in `jobs/`
(PDF), and an email link to Fr. Paschal. To close an opening, delete its article (and its PDF). `jobs/headmaster.pdf` is the
school's own PDF; `jobs/latin-teacher.pdf` was made from their Word file (15 Dec 2026), text unchanged, laid out like the
Headmaster one. The CMS page holds only

    <div class="sbp" id="sbp-embed-jobs"><p>Loading job openings… If this doesn’t appear, call 256-739-6682.</p></div>
    <script src="https://munkachy.github.io/sbp/embed/embed.js" defer></script>

## Store order form: Christmas ornament and T-shirt (for the current site, Dec 2026)

`embed/ornaments.js` draws the whole order form: the 2026 ornament (photos front/back `images/ornament-2026-*.webp`),
the St. Bernard Short Sleeve T (`images/st-bernard-tshirt.webp`, $25, a quantity box per size S/M/L/XL, so a size is
always chosen; added 10 Dec 2026), ship $9 flat for the whole order or free pick-up, buyer details, summary, Blackbaud
Checkout pop-up. The CMS page holds only

    <div class="sbp" id="sbp-ornaments"><p>Loading the ornament order form… If it doesn't appear, call 256-739-6682.</p></div>
    <script src="https://munkachy.github.io/sbp/embed/ornaments.js" defer></script>

The order goes to the betterBB server on the office Mac (`/store/ornaments/start|complete`, munkachy/betterBB
`reporting/bbreport/store.py`, config `config/store-ornaments-2026.json`), which sets the amount, captures it once and records it
in Raiser's Edge (fund 106, event 9 Merchandise). **Live merchant account: real charges.** Price and shipping are in both
`ITEM`/`SHIRT` (display) and the betterBB config `items` (charged; field names must match): change both. Staff see orders at br.taile138aa.ts.net/store-orders;
buyers get a printable **receipt on the page** (no email); the office Mac emails a staff notice (through the festival
mailbox, Google, until Microsoft 365).
Test locally with a fake `BlackbaudCheckout` and `data-api` / `data-base` attributes on the div pointing at a local server.

## Faculty directory (for the current site, Dec 2026)

`embed/faculty.js` draws www.stbernardprep.com/about/faculty-directory: arched photo cards and the profile panel from the
right, measured from the CMS's own staff directory, which it replaces. The CMS page holds only

    <div class="sbp" id="sbp-faculty"><p>Loading the faculty directory… If it doesn’t appear, call 256-739-6682.</p></div>
    <script src="https://munkachy.github.io/sbp/embed/faculty.js" defer></script>

**The people are the list at the top of the file**, one line each, shown in that order (alphabetical by last name). Text was
taken from the CMS on 14 Dec 2026. `?staff=SLUG` opens a profile (the panel's share button makes that link).
**New photos:** put them in a folder outside the repo, then `python3 tools/faculty.py FOLDER` lists who gets which photo
and `--write` saves them to `images/faculty/` (SLUG.jpg 900 px, SLUG-s.jpg 500 px, no camera data). Only a first and last name in the
file name match by themselves; settle the rest with `FILE --for SLUG --write`. A new person needs a line in the list first.
A public Drive folder's files can be listed at `drive.google.com/embeddedfolderview?id=ID` and fetched with curl.
The cards show the top of the photo, which suits the Nov 2026 portraits (4:5, from the school's Drive folder).
In place on the live page since 14 Dec 2026. Not listed yet, photos in the Drive folder: Shelly Hodo; "Ysabel Layug" and
"Michelle Scott" may be Ysabel Nguyen and Michelle Rowe (ask).
Waiting for photos from Mr. Farley (15 Dec 2026): Betty Hauk (counselor, replaced Phuong Nguyen), Mark Stevens (Athletic Director),
Fr. John O'Donnell (chaplain, replaced Abbot Cletus). Titles, emails and bios for them are not known yet.
Test: Playwright on the live page, routing `munkachy.github.io/sbp/` to the local files.

## The Benedictine Beat (podcast, for the current site)

`embed/podcast.js` draws the whole podcast on one page (www.stbernardprep.com/the-benedictine-beat): episode tabs,
a navy listening card (cover, player with 15/30 s skips and speed) that the essay wraps around (float). The CMS page holds only

    <div class="sbp" id="sbp-podcast"><p>Loading The Benedictine Beat…</p></div>
    <script src="https://munkachy.github.io/sbp/embed/podcast.js" defer></script>

**Episodes are the list at the top of `podcast.js`**, newest first: guest, role, essay title and paragraphs (by
Rachael Stover), `audio/beat-N.m4a`, square cover `images/beat-N.jpg`, and `release` (an episode stays hidden until
then; `?preview` on the page address shows it early). Audio comes from the school's originals (mp4 files with a black
picture): `ffmpeg -i in.mp4 -vn -af loudnorm=I=-16:TP=-1.5:LRA=11:<measured values>:linear=true -ar 48000 -c:a aac
-b:a 96k -ac 2 -movflags +faststart beat-N.m4a` (two-pass loudnorm, so every episode plays at -16 LUFS). Covers: 600 px
square. SoundCloud is no longer needed; `soundcloud` in an entry is only a fallback for an episode without `audio`.
Episode 3 (Dr. Craig Mann, theology, history and music) added 29 Oct 2026 with the essay's "will time" corrected to "will take time".
Episode 4 (Brother Raphael, the Divine Office) added 13 Nov 2026: cover cropped from a group photo of four monks, and the
essay's picture (Millet's *The Angelus*) shown through the entry's optional `figure` ({src, alt, caption, after: N}:
the picture follows paragraph N); "praying, The Angelis" corrected to "praying the Angelus".
Episode 5 (Matthew Shaddrix, law and theology) added 7 Dec 2026: the book cover of Chesterton's *The Everlasting Man* as a
narrow `figure` (`width`: 220, `float`: "right", so the essay wraps around it), and a new optional `note` (HTML, gold box after the essay) carrying the Christendom College
summer program link; "Western culture, spends" corrected to "Western culture spends".

## Alumni Christmas Party poll (for the current site)

`embed/alumni-poll.js` draws a one-question date poll (four answers, name, optional class year) on
www.stbernardprep.com/alumni/reunions-events, styled like that page (centered, uppercase Gyst headings on the pale-blue
`rgba(167,196,210,.25)` band, Interstate 300 at 19px, gold-outlined pill button). The CMS page holds only

    <div class="sbp" id="sbp-alumni-poll"><p>Loading the poll… If it doesn’t appear, email festivals@stbernardprep.com.</p></div>
    <script src="https://munkachy.github.io/sbp/embed/alumni-poll.js" defer></script>

**The wording and dates are `POLL` at the top of the file** (text from Anabelle, 9 Nov 2026; deadline Friday, Nov. 13, 2026: `closes`
is the end of that day, Central; after it the page shows "The poll has closed"). Answers go to a Google Sheet through the Apps Script web app in
`tools/alumni-poll-sheet.gs` (set-up steps at its top); its `/exec` URL goes in `SHEET_URL`. Until that is set the
poll asks people to email. The browser posts a plain form (`URLSearchParams`, no preflight, which Apps Script can't
answer). Each browser gets a random id, so a changed answer updates that person's row instead of adding one; "Totals"
counts them. Test like the calendar: Playwright on the live page, route the script URL to the local file and
`script.google.com` to a fake reply (the built-in browser pane blocks localhost scripts in live pages).
For a later poll, copy the file, change `POLL.id` and the box id, and make a new Sheet.

## Links to pages not built yet

Every link to an inner page goes to the live site (`https://www.stbernardprep.com/...`). As each page is built here,
change its links (menu, panels, footer) to the relative path, keeping the same address as the old site
(e.g. `admissions/visit-us/`), so old links and search results keep working.

## Fonts

Gyst (headings, `gyst-variable`) and Interstate (text, `interstate`), which the school is licensed to use. `fonts.css` holds
the same `@font-face` rules as the current site's stylesheet, pointing at the school's Adobe Fonts kit on use.typekit.net.
Adobe's license allows the files to be served only from Adobe, so never download them into this repository. If Adobe
ever refuses this domain, the kit's allowed domains are set in the school's Adobe Fonts account (fonts.adobe.com →
Web Projects); until then the page falls back to Georgia and Arial.

## Video

Made with ffmpeg from the Vimeo originals (account `stbernardprep`):
`ffmpeg -i in.mp4 -an -vf scale=1280:-2 -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart hero-720.mp4`
(1920 for the 1080 version; the tour keeps its sound: `-c:a aac -b:a 96k`, crf 26; `tour-1080.mp4` is crf 25 with
`-maxrate 2000k -bufsize 4000k` to stay at 81 MB). GitHub refuses files over 100 MB.

## Testing

Serve the parent folder so the path matches Pages: `cd .. && python3 -m http.server 8765`, open
`http://127.0.0.1:8765/sbp/`. Check desktop (1440 wide) and phone (390 wide) with Playwright: no console errors,
no sideways scroll (`document.documentElement.scrollWidth` equals the window width).

## Going live (when stbernardprep.com points here)

0. Remove the lock: `tools/lock.py open` into the repo root (overwriting the lock pages), delete `locked/`, `tools/lock.py`, `assets/lock.js`.
1. `index.html`: remove `<meta name="robots" content="noindex, nofollow">`; change `og:image` and the JSON-LD `logo`/`image`
   from `munkachy.github.io/sbp/` to `www.stbernardprep.com/`.
2. `robots.txt`: replace with the "At launch" text in it. `sitemap.xml`: list every page built.
3. `404.html`: change `/sbp/` to `/`.
4. Add a `CNAME` file with `www.stbernardprep.com`, set the domain under Settings → Pages, then change the school's DNS.
5. Verify the site in Google Search Console and submit the sitemap.

The canonical link already points to www.stbernardprep.com, so the preview never competes with the real site in search.

## Rules for every Claude session (Br. Augustine, 11 Nov 2026)

These override Claude Code's default habits.

- **No watching, polling or waking up later.** After opening a pull request, do **not** subscribe to its activity
  (`subscribe_pr_activity`) and do not wait on it: Br. Augustine merges it, or asks for changes himself. Don't set
  reminders or scheduled check-ins (`send_later`, `ScheduleWakeup`, scheduled tasks, `/loop`), don't run `Monitor`
  or sleep-and-recheck loops, and don't keep checking CI, deploys or other sessions. Where a step needs a check
  (say, that a deploy went live), check **once**, report what you saw, and end the turn. Tokens spent waiting are wasted.
- **Never type a password, key or token into a command.** Approving a command with "don't ask again" saves it word
  for word in `.claude/settings.local.json`. Read secrets from a file or the environment
  (`LECTIONARY_PASSWORD="$(cat ~/.psalter-pw)" python3 …`, keys in `.env`), so a saved rule holds only the file name.
  When asked to approve, prefer a pattern (`Bash(python3 -m bbreport:*)`) over one exact command.
- `.claude/settings.local.json` and `CLAUDE.local.md` are personal and never committed (they're in `.gitignore`).
