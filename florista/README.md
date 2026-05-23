# 🌹 Florista — Florist eCommerce Landing Page

> Premium florist eCommerce homepage — production-ready HTML/CSS/JS.

---

## 📁 Project Structure

```
florista/
├── index.html          ← Main HTML file (all sections)
├── css/
│   └── style.css       ← Complete design system & styles
├── js/
│   └── main.js         ← Interactions, animations, form handling
└── README.md           ← This file
```

---

## ✅ Sections Implemented

| Section | Status |
|---|---|
| Navigation (sticky, mobile-responsive) | ✅ |
| Hero Section | ✅ |
| Marquee strip | ✅ |
| Occasion-Based Categories | ✅ |
| Featured Products (with tabs) | ✅ |
| Why Shop With Us | ✅ |
| Testimonials | ✅ |
| Newsletter / CTA | ✅ |
| Footer (full, with links, payments) | ✅ |
| Back-to-top button | ✅ |

---

## 🚀 Deployment Options

### Option 1 — Netlify Drop (Fastest, Free)

1. Go to **https://app.netlify.com/drop**
2. Drag and drop the entire `florista/` folder into the page
3. Netlify auto-deploys — you get a live URL instantly (e.g. `https://amazing-florista.netlify.app`)
4. *(Optional)* Connect a custom domain under Site Settings → Domain Management

---

### Option 2 — GitHub Pages (Free, version-controlled)

```bash
# Step 1: Initialize git in the project folder
cd florista
git init
git add .
git commit -m "Initial commit — Florista landing page"

# Step 2: Create a new repo on GitHub (no README)
# Then push:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/florista.git
git push -u origin main

# Step 3: Enable GitHub Pages
# Go to repo → Settings → Pages
# Source: Deploy from branch → main → / (root) → Save
# Your site will be live at: https://YOUR_USERNAME.github.io/florista/
```

---

### Option 3 — Vercel (Free, fast CDN)

```bash
# Step 1: Install Vercel CLI (requires Node.js)
npm install -g vercel

# Step 2: Deploy from the project folder
cd florista
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name: florista
# - In which directory is your code? ./
# - Want to override settings? N

# Your site deploys to: https://florista.vercel.app
```

---

### Option 4 — AWS S3 Static Hosting

```bash
# Prerequisites: AWS CLI installed and configured

# Step 1: Create S3 bucket
aws s3 mb s3://florista-website --region ap-south-1

# Step 2: Enable static website hosting
aws s3 website s3://florista-website/ \
  --index-document index.html \
  --error-document index.html

# Step 3: Make bucket public
aws s3api put-bucket-policy \
  --bucket florista-website \
  --policy '{
    "Version":"2012-10-17",
    "Statement":[{
      "Effect":"Allow",
      "Principal":"*",
      "Action":"s3:GetObject",
      "Resource":"arn:aws:s3:::florista-website/*"
    }]
  }'

# Step 4: Upload files
aws s3 sync . s3://florista-website/ --exclude ".git/*" --exclude "README.md"

# Site URL: http://florista-website.s3-website.ap-south-1.amazonaws.com
```

---

### Option 5 — Firebase Hosting (Free tier)

```bash
# Prerequisites: Node.js installed

# Step 1: Install Firebase CLI
npm install -g firebase-tools

# Step 2: Login
firebase login

# Step 3: Inside the florista folder
firebase init hosting

# When prompted:
# - Use existing project or create new
# - Public directory: . (dot for current folder)
# - Configure as SPA? N
# - Overwrite index.html? N

# Step 4: Deploy
firebase deploy

# Live at: https://YOUR_PROJECT_ID.web.app
```

---

### Option 6 — Traditional cPanel / Shared Hosting

1. Login to your cPanel dashboard
2. Open **File Manager** → navigate to `public_html/`
3. Click **Upload** and upload the entire `florista/` folder contents
4. Or use FTP:
   ```bash
   # Using lftp or FileZilla
   # Host: ftp.yourdomain.com
   # Upload all files to: public_html/
   ```
5. Access via `https://yourdomain.com`

---

## 🌐 Custom Domain Setup (for Netlify/Vercel)

### Netlify
1. Site Settings → Domain Management → Add custom domain
2. Add your domain: `www.florista.in`
3. Update DNS: Add CNAME pointing `www` → `your-site.netlify.app`
4. Enable HTTPS: Netlify auto-provisions SSL via Let's Encrypt

### Vercel
1. Project Dashboard → Domains → Add
2. Enter `florista.in`
3. Follow DNS instructions (add A record or CNAME)
4. SSL auto-provisioned

---

## 🔧 Local Development

No build tools needed — it's pure HTML/CSS/JS.

```bash
# Using Python (built-in)
cd florista
python3 -m http.server 8080
# Open: http://localhost:8080

# Using Node.js (npx)
npx serve .
# Open: http://localhost:3000

# Using VS Code
# Install "Live Server" extension → Right-click index.html → Open with Live Server
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary (Rose) | `#d94057` |
| Sage Green | `#4a7c59` |
| Golden | `#f0a500` |
| Cream BG | `#fdf8f3` |
| Charcoal | `#1a1a1a` |
| Display font | Cormorant Garamond |
| Body font | DM Sans |

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Chrome & Safari

---

## ⚡ Performance Tips (for production)

1. **Compress images** — Use WebP format, run through squoosh.app
2. **Minify CSS/JS** — Use terser and cssnano, or bundle with Vite
3. **Self-host fonts** — Download from Google Fonts and serve locally
4. **Add meta OG tags** — For social sharing previews
5. **Enable gzip** — On your server/CDN for faster delivery

---

Made with 🌹 by Florista Design Team
