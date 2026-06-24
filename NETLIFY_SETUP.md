# 🚀 Deploy to Netlify — Complete Guide

## What Changed
- ✅ Python Flask backend → Netlify Functions (serverless)
- ✅ No backend server needed to run
- ✅ Frontend + Functions = Everything on Netlify
- ✅ FREE hosting, auto-scaling, auto-deploys from GitHub

---

## Step 1 — Prepare Your Code

### 1.1 Install Git (if not already done)
[Download Git](https://git-scm.com) → Install → Restart computer

### 1.2 Set up Git on Your Computer
Open PowerShell and run:
```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

### 1.3 Initialize Git in Your Project
In your project folder (in PowerShell):
```bash
git init
git add .
git commit -m "Initial commit - Archi's Interiors"
```

---

## Step 2 — Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Sign up (free) or log in
3. Click **New Repository**
4. Name it: `archis-interiors-website`
5. Click **Create repository**
6. Follow the instructions to push your code (GitHub will show you the exact commands)

Basic commands will be:
```bash
git remote add origin https://github.com/YOUR_USERNAME/archis-interiors-website.git
git branch -M main
git push -u origin main
```

---

## Step 3 — Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **Sign up** → Choose "GitHub" → Authorize
3. Click **New site from Git**
4. Select your repository: `archis-interiors-website`
5. **Build settings** (auto-filled):
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/build`
   - Functions directory: `functions`
6. Click **Deploy site**

**Wait 2-3 minutes** → Your site goes live! 🎉

You'll get a URL like: `https://archis-interiors-abc123.netlify.app`

---

## Step 4 — Add Environment Variables (Netlify)

1. In Netlify, go to **Site settings** → **Build & deploy** → **Environment**
2. Click **Add environment variable**
3. Add this:
   - Key: `WHATSAPP_NUMBER`
   - Value: `919727695656`
4. Click **Save**
5. Netlify auto-redeploys ✅

---

## Step 5 — Set Custom Domain (Optional)

1. Buy domain at [Namecheap](https://namecheap.com) or similar (~$2/year)
2. In Netlify, go to **Domain settings**
3. Click **Add custom domain**
4. Enter your domain: `archis-interiors.com`
5. Follow instructions to point your domain to Netlify (takes 24-48 hours)

**Example:** `archis-interiors.com` → shows Netlify site

---

## Step 6 — Update Code Anytime

Just edit files locally and push to GitHub:
```bash
git add .
git commit -m "Update portfolio images"
git push
```

Netlify automatically rebuilds and redeploys! ✅

---

## Folder Structure for Netlify

```
archis-interiors-website/
├── netlify.toml               ← Netlify config (auto-runs build)
├── functions/                 ← Serverless backend functions
│   ├── contact.js            ← Contact form handler
│   ├── project.js            ← Project brief handler
│   └── validators.js         ← Validation logic
├── frontend/                 ← React app
│   ├── src/
│   ├── package.json
│   └── build/                ← Auto-generated after build
└── .gitignore
```

---

## Troubleshooting

| Problem | Solution |
|---|---|
| Deploy fails | Check build logs in Netlify (Deploy tab → scroll down) |
| Forms not working | Make sure `WHATSAPP_NUMBER` env var is set in Netlify |
| WhatsApp doesn't open | Check your WhatsApp number in Netlify env vars |
| Site shows old version | Hard refresh (Ctrl+Shift+R) or clear cache |

---

## Testing Before Going Live

Locally test everything works:
```bash
cd frontend
npm install
npm start
```

Should work on `http://localhost:3000`

---

## That's It! 🎉

Your site is now live, scales automatically, and costs $0/month.

**Questions?** Open an issue on GitHub or contact Tia.
