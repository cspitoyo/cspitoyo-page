# cspitoyo.com — Setup Guide

## What you have
- `index.html` — your website
- `admin/index.html` — your CMS dashboard (lives at cspitoyo.com/admin)
- `admin/config.yml` — defines what you can edit in the CMS
- `netlify.toml` — Netlify configuration

---

## Step 1 — Put files on GitHub (5 minutes)

1. Go to github.com and create a free account if you don't have one
2. Click **New repository** → name it `cspitoyo` → set to **Public** → Create
3. Upload all these files (drag and drop works):
   - `index.html`
   - `netlify.toml`
   - `admin/` folder (with both files inside)

---

## Step 2 — Deploy on Netlify (5 minutes)

1. Go to netlify.com → Sign up free (use your GitHub account)
2. Click **Add new site** → **Import an existing project** → **GitHub**
3. Select your `cspitoyo` repository
4. Leave build settings as default → Click **Deploy site**
5. Your site is now live on a random netlify.app URL

---

## Step 3 — Connect your domain (10 minutes)

1. In Netlify: **Site settings** → **Domain management** → **Add custom domain**
2. Type `cspitoyo.com` → Verify
3. In your domain registrar (wherever you bought cspitoyo.com):
   - Add a CNAME record: `www` → your-site-name.netlify.app
   - Or follow Netlify's DNS instructions for the apex domain
4. Wait 10–30 minutes for DNS to propagate

---

## Step 4 — Enable the CMS (5 minutes)

1. In Netlify: **Site settings** → **Identity** → **Enable Identity**
2. Scroll down → **Git Gateway** → **Enable Git Gateway**
3. Under **Registration** → set to **Invite only**
4. Go to **Identity** tab → **Invite users** → enter your own email
5. Check your email → click the invite link → set a password

---

## Step 5 — Write your first post

1. Go to `cspitoyo.com/admin`
2. Log in with your email and password
3. Click **Writing** → **New Writing**
4. Write, set category, hit **Publish**
5. Done — it appears on your site within seconds

---

## What you can edit in the CMS

| Section | What you can change |
|---|---|
| Writing | Create, edit, delete posts |
| Projects | Add/edit project cards |
| Now Page | Update what you're working on |
| About | Edit your bio paragraphs |

---

## Day-to-day workflow

1. Go to cspitoyo.com/admin
2. Log in
3. Write → Publish
4. That's it

---

## Need help?
- Netlify docs: docs.netlify.com
- Decap CMS docs: decapcms.org/docs
