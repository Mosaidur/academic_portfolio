# Mosaidur Rahman Asif — Personal Portfolio & Executive Profile

A premium, human-designed, and 100% data-driven personal portfolio website engineered for **Mosaidur Rahman Asif** (Project Manager, Software Engineer, AI/ML Researcher, and Data Science Researcher).

Built strictly using **HTML5, CSS3, and Vanilla JavaScript** with zero external framework dependencies (No React, No Tailwind, No Bootstrap, No jQuery).

---

## 🌟 Key Highlights & Design Architecture

- **100% Data-Driven**: All content, career history, metrics, projects, research, faculty recommendations, and contact info are loaded dynamically from `data/portfolio.json`. You can update your entire portfolio by editing a single JSON file without touching HTML.
- **Universal Compatibility**: Works immediately by double-clicking `index.html` directly from your Desktop / File Explorer (`file:///`) as well as when served via HTTP/HTTPS (Live Server, GitHub Pages, Netlify, Vercel).
- **Executive Dark & Light Mode**: Built-in dark/light theme system with automatic `localStorage` persistence and OS color scheme fallback.
- **Clean Editorial Design**: Deep navy / midnight blue accent aesthetic (`#070B14`, `#0E1626`, `#2563EB`, `#38BDF8`), refined typography with *Plus Jakarta Sans* & *Inter*, whitespace, and subtle micro-interactions.
- **Interactive Project Filtering**: Live client-side category filtering across Mobile, Web, AI, and Enterprise projects.
- **ScrollSpy & Smooth Navigation**: Sticky glassmorphism header with active section tracking, smooth anchor scrolling, and a touch-optimized mobile drawer menu.
- **Performance & SEO Ready**: Includes JSON-LD structured schema (`Person`), Open Graph tags, lazy-loaded visual assets, and high-performance `IntersectionObserver` scroll animations.

---

## 📁 Project Directory Structure

```
Portfolio/
├── index.html                  # Semantic HTML5 application shell & SEO meta tags
├── README.md                   # Complete documentation and editing guide
├── css/
│   ├── style.css               # Design tokens, color system, typography & components
│   ├── responsive.css          # Responsive layouts across mobile, tablet, and desktop
│   └── animations.css          # Keyframes, scroll-reveal classes & hover effects
├── js/
│   ├── app.js                  # Main coordinator, theme switcher & form validator
│   ├── data-loader.js          # Fetch engine, error fallback & JSON-LD schema builder
│   ├── navigation.js           # Sticky header, scrollspy active link & mobile drawer
│   ├── animations.js           # Scroll reveal observer, counters & progress bar
│   └── components.js           # Dynamic UI component renderers for all JSON sections
├── data/
│   ├── portfolio.json          # Master data architecture containing 100% of resume data
│   └── portfolio-data.js       # Zero-CORS data provider for direct file:// opening
└── assets/
    ├── images/
    │   ├── profile.jpg         # Original executive portrait of Mosaidur Rahman Asif
    │   └── projects/           # High-resolution vector project illustrations
    └── icons/                  # Vector icons and branding assets
```

---

## 🚀 How to Open & Run

### Method 1: Instant Direct Open (No Server Needed)
Simply **double-click `index.html`** in your file manager. The website will load and render all sections dynamically.

### Method 2: Using VS Code Live Server
1. Open the `Portfolio` folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **"Open with Live Server"**.

### Method 3: Using Node.js / npx
```bash
npx serve .
```

---

## ✏️ How to Edit & Update Content

All content is managed through [`data/portfolio.json`](data/portfolio.json) (and mirrored in `data/portfolio-data.js`).

### 1. Update Personal Info & Profile Picture
In `data/portfolio.json`, update the `personal` object:
```json
"personal": {
  "name": "Mosaidur Rahman Asif",
  "role": "Project Manager & Software Engineer",
  "location": "Dhaka, Bangladesh",
  "email": "mosaidurasif@gmail.com",
  "phone": "+880 1847-140191",
  "profileImage": "assets/images/profile.jpg",
  "availability": "Available for Leadership & Engineering Roles"
}
```
To replace your profile photo, simply place your new image in `assets/images/` and update `"profileImage"`.

### 2. Add or Edit Projects
Add a new item to the `"projects"` array:
```json
{
  "title": "New System Name",
  "category": "Mobile App",
  "description": "Short overview of the project and impact.",
  "technologies": ["Flutter", "Dart", "Firebase"],
  "role": "Lead Architect",
  "year": "2026",
  "image": "assets/images/projects/your-image.svg",
  "links": {
    "live": "https://example.com",
    "github": "https://github.com/mosaidur"
  }
}
```

### 3. Add or Modify Work Experience
Add a new item to the `"experience"` array:
```json
{
  "company": "Company Name",
  "position": "Position Title",
  "period": "Start Date – End Date",
  "location": "Dhaka, Bangladesh",
  "type": "Full-Time",
  "description": "Summary of role and achievements.",
  "responsibilities": [
    "Responsibility 1",
    "Responsibility 2"
  ],
  "technologies": ["Flutter", "Clean Architecture", "Jira"]
}
```

### 4. Automatic Section Omission
If any section in `data/portfolio.json` is set to an empty array (for example `"research": []` or `"certifications": []`), that entire section is automatically hidden from the DOM cleanly.

---

## 🌐 Deployment Guide

### 1. Deploy to GitHub Pages (Free)
1. Initialize a git repository and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
2. Go to repository settings on GitHub → **Pages** → Source: `Deploy from a branch` (`main` / root) → **Save**.

### 2. Deploy to Netlify / Vercel (1-Click)
- Drag and drop the `Portfolio` directory directly into Netlify Drop ([app.netlify.com/drop](https://app.netlify.com/drop)), or link your GitHub repository on Vercel.

---

## 📄 License & Credits
© 2026 **Mosaidur Rahman Asif**. All rights reserved.
