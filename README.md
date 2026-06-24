HEAD
# Archi's Interior's — Official Website

Modern, responsive website for Archi's Interior's Design Studio.
- **Frontend:** React 18 + React Router
- **Backend:** Netlify Serverless Functions
- **Hosting:** Netlify (free)
- **Features:** Contact form → WhatsApp, Project inquiry → WhatsApp

---

## 🚀 Quick Start (Local Development)

### Requirements
- Node.js 16+ ([download](https://nodejs.org))
- Git ([download](https://git-scm.com))

### Setup
```bash
git clone https://github.com/YOUR_USERNAME/archis-interiors-website.git
cd archis-interiors-website/frontend
npm install
npm start
```

Browser opens at `http://localhost:3000`

---

## 📤 Deploy to Netlify

Follow **NETLIFY_SETUP.md** for complete instructions.

Quick summary:
1. Push code to GitHub
2. Connect GitHub to Netlify
3. Netlify auto-builds and deploys
4. Add `WHATSAPP_NUMBER` environment variable
5. Done! 🎉

---

## 📁 Project Structure

```
archis-interiors-website/
├── netlify.toml              ← Netlify configuration
├── functions/                ← Serverless backend (Node.js)
│   ├── contact.js           ← Contact form endpoint
│   ├── project.js           ← Project brief endpoint
│   └── validators.js        ← Form validation logic
├── frontend/                ← React application
│   ├── src/
│   │   ├── pages/           ← Page components
│   │   ├── components/      ← Reusable components
│   │   ├── utils/           ← API calls, helpers
│   │   ├── App.jsx
│   │   └── App.css
│   ├── public/
│   ├── package.json
│   └── build/               ← Production build (auto-generated)
├── NETLIFY_SETUP.md         ← Deployment guide
└── .gitignore
```

---

## 🎨 Customization

### Change Instagram Handle
Search for `@archis.interiors` in:
- `frontend/src/components/Footer.jsx`
- `frontend/src/pages/Contact.jsx`
- `frontend/src/pages/Home.jsx`

Replace with your handle: `@YOUR_INSTAGRAM_HANDLE`

### Change WhatsApp Number
Edit `functions/contact.js` and `functions/project.js`:
```javascript
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
```

Or set `WHATSAPP_NUMBER` environment variable in Netlify.

### Change Colors
Edit `frontend/src/App.css` — all brand colors use CSS custom properties (`--navy`, `--cream`, etc.)

### Change Brand Text
Search for "Aarchana Singh Kumawat" and "Archi's Interior's" to update branding throughout.

---

## ✨ Features

✅ **Contact Form** → Submits to your WhatsApp  
✅ **Project Brief Form** (4-step wizard) → Submits to your WhatsApp  
✅ **Portfolio Gallery** with lightbox  
✅ **Testimonials** section  
✅ **Services Showcase**  
✅ **About Page** with founder spotlight  
✅ **Responsive Design** (mobile, tablet, desktop)  
✅ **WhatsApp Float Button**  
✅ **Dark Navy + Cream Brand Colors**  

---

## 🔧 Environment Variables

Create `.env` in root (for local development):
```
WHATSAPP_NUMBER=919727695656
```

On Netlify, add via **Site settings → Build & deploy → Environment**

---

## 📞 Contact Info

- **WhatsApp:** +91 97276 95656 / +91 99280 83763
- **Email:** archinterior2009@gmail.com
- **Cities:** Ahmedabad & Udaipur
- **Hours:** 10 AM – 7 PM, Mon–Sat
- **Instagram:** @archis.interiors

---

## 📄 License

Private project. All rights reserved © 2009-2026 Archi's Interior's

---

## 🆘 Support

For deployment issues, see **NETLIFY_SETUP.md**

For code issues, check:
1. Netlify deploy logs
2. Browser console errors
3. Function logs in Netlify dashboard

---

Made with ❤️ by Tia (tanviflipflopdigital)
=======
# Archis-Interior
>>>>>>> a8263288e9faa1d7131720a88160a5ac039fad43
