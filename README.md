# Twin Mango website

A static website for Twin Mango (farmstay, retreat and permaculture centre in Gorubathan, Kalimpong), built with [Eleventy](https://www.11ty.dev/) and edited with [Decap CMS](https://decapcms.org/) through **Decap Turbo** (Decap's hosted login service). It is set up to host free on **Netlify**.

What the editor can change, from `/admin/`:

- **Blog posts**: any number, with cover image, summary, tags and a draft switch.
- **Pages**: any number (About, Accommodation, a new workshop page...). Each page can be shown or hidden in the top menu, with its own menu order.
- **Site settings > Contact info and social links**: email, phone, WhatsApp, address, map link, social links, and an on/off switch for the contact form.
- **Site settings > Home page**: every section of the home page (hero, photo strip, where you'll stay, getting here, workshops, activities, hosts).
- **Site settings > Contact info**: also the logo and the "Plan your stay" photo band shown above the footer.

The contact form uses Netlify Forms, so messages arrive in the Netlify dashboard (and by email if you turn that on).

## Files

| Path | What it is |
|---|---|
| `admin/config.yml` | Decap CMS settings: login backend and the editable fields |
| `admin/index.html` | Loads the CMS at `/admin/` |
| `src/posts/` | Blog posts (Markdown) |
| `src/pages/` | Pages (Markdown) |
| `src/_data/site.json` | Contact info and social links |
| `src/_data/home.json` | Home page content |
| `src/_includes/layouts/` | Page templates |
| `src/css/style.css` | All styling (colours at the top) |
| `src/images/uploads/` | Images uploaded through the CMS |
| `netlify.toml` | Netlify build settings |

## Deploy, step by step

### 1. Put the code on GitHub

1. Create a new repository on GitHub (private is fine), for example `twin-mango-site`.
2. Upload or push every file in this folder to the `main` branch. Leave out `node_modules/` and `_site/` (already in `.gitignore`).

### 2. Create the Netlify site

1. Sign in at [app.netlify.com](https://app.netlify.com) (the free plan is enough).
2. Choose **Add new project > Import an existing project > GitHub**, and pick the repository.
3. Netlify reads `netlify.toml`, so the build command (`npm run build`) and publish folder (`_site`) fill in on their own. Click **Deploy**.
4. When it finishes, note the address, such as `https://something-random.netlify.app`. You can rename it under **Project configuration > Change project name**, for example to `twin-mango`.
5. Turn on the contact form: **Project configuration > Forms**, enable form detection, then redeploy once (Deploys > Trigger deploy). To get messages by email, add a notification under **Forms > Form notifications**.

### 3. Set up Decap Turbo (CMS login)

1. Go to [decapcms.org/turbo](https://decapcms.org/turbo/) and sign up. A new organization starts on the **Free** plan.
2. In the Turbo dashboard, open **Git connection** and install the **Turbo GitHub App** on the account that owns the repository. You can limit it to just this repository.
3. Open **Sites** and create a site:
   - **Site name:** Twin Mango
   - **Git provider:** GitHub
   - **Repo:** `your-github-name/twin-mango-site`
   - **Branch:** `main`
   - **Config path:** `admin/config.yml` (the default; keep it)
   - **Admin interface URL(s):** `https://YOUR-SITE.netlify.app/admin/` (add your own domain later, one per line)
4. Copy the **Site ID** from the site's **Overview** tab.

### 4. Connect the CMS to Turbo

1. In GitHub, edit `admin/config.yml` and replace `REPLACE_WITH_YOUR_TURBO_SITE_ID` with the Site ID.
2. While there, replace `https://twin-mango.netlify.app` in `site_url` and `display_url` with your real Netlify address. Do the same for `url` in `src/_data/site.json`.
3. Commit. Netlify rebuilds in about a minute.

### 5. Log in and edit

1. Open `https://YOUR-SITE.netlify.app/admin/` and click **Login with Turbo**.
2. Sign in with the Turbo account from step 3.
3. Start with **Site settings > Contact info** (the starter email and phone are placeholders), then replace the sample posts and photos.

Every save in the CMS is a commit to GitHub, and Netlify republishes the site a minute or so later.

## Free tier limits to know about (checked December 2026)

- **Decap Turbo Free:** 1 site, 1 editor seat, 100 CMS saves a month, 2,500 proxy requests a day. Turbo's own media library is a paid feature, so images are stored in the repository (`src/images/uploads/`), which works fine.
- **Netlify Free:** 300 credits a month. Each production deploy uses 15 credits and bandwidth uses 20 credits per GB, so there is room for roughly 15 to 20 published edits a month. If credits run out, the site is paused until the next month. Form submissions are free.
- Because every CMS save triggers a deploy, the Netlify deploy budget is the tightest limit. Tips: do edits in batches, and use the CMS's draft switch on posts. You can also try the editorial workflow line in `admin/config.yml` (saves go to draft branches, which deploy for free, and only Publish uses credits). It hasn't been tested with Turbo yet.

## Editing on your own computer (optional)

You need Node.js 20 or newer.

```bash
npm install
npm start          # site at http://localhost:8080
npm run cms        # in a second terminal; then open http://localhost:8080/admin/
```

With `npm run cms` running, the CMS edits your local files directly, with no login.

## Starter content

Text is adapted from the "A Return to Earth" workshop site. The photos are loaded from that Wix site (`static.wixstatic.com`), resized on the fly by Wix. They will break if the Wix site is deleted, so it's worth uploading the originals through the CMS at some point: each image field has an upload button, and uploads are stored in `src/images/uploads/`. The email, phone and WhatsApp numbers are placeholders.

## Design

- Colours and fonts are set at the top of `src/css/style.css`: blush `#fff1ea`, olive-brown ink `#463b27`, and moss, khaki, slate and deep-brown bands.
- Headings use Archivo at its widest setting; body text uses Wix Madefor Text. Both come from Google Fonts.
