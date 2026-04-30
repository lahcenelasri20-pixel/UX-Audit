# Deployment Guide

## Option 1: Vercel (Recommended)

### Deploy via CLI
```bash
npm i -g vercel
vercel
```

### Deploy via Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..."
3. Select "Project"
4. Import from GitHub
5. Deploy

### Deploy via Drag & Drop
1. Go to [vercel.com](https://vercel.com/dashboard)
2. Click "Add New..." → "Project"
3. Select "Import Project"
4. Drag the entire folder to the upload area

## Option 2: GitHub Pages

1. Create a new repository on GitHub
2. Push your files:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u main
```

3. Go to repository Settings → Pages
4. Select "main" branch and save

## Project Structure
```
├── index.html          # Homepage
├── articles.html     # Articles page
├── case-studies.html # All case studies
├── article-detail.html # Article detail
├── case-study-1.html  # Case study detail
├── styles.css         # Main styles
├── main.js          # Main JS
├── assets/          # Images
├── vercel.json       # Vercel config
├── .gitignore      # Git ignore
├── README.md       # Readme
└── DESIGN.md      # Design system
```

## Notes
- All external CDN links (Lucide, GSAP, Google Fonts) work on Vercel
- No build step required - this is pure static HTML/CSS/JS