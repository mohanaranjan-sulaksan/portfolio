# Sulaksan - Developer Portfolio

A modern, responsive, developer-style personal portfolio website for **Sulaksan (Mohanaranjan Sulaksan)**, Computer Engineering undergraduate at the University of Sri Jayewardenepura, Sri Lanka.

Targeted for **Software Engineering** and **Full Stack Developer** internship applications.

---

## 🚀 Tech Stack

- **Framework**: [React.js](https://react.dev/) (v18)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Pure CSS3 with Custom Properties (Modern Dark Developer Theme & Glassmorphism)
- **Fonts**: Inter (Sans-serif) & Fira Code (Monospace)

---

## 📂 Project Architecture

```
Portfolio/
├── public/
│   ├── favicon.svg                           # Sleek developer brand icon
│   └── assets/
│       ├── Sulaksan_CV.pdf                   # Downloadable resume file
│       ├── avatar.svg                        # Developer avatar illustration
│       ├── projects/
│       │   ├── intelligate.svg               # Smart Gate Automation visual
│       │   ├── bus-tracking.svg              # Transit Telemetry app visual
│       │   └── flappy-bird.svg               # 2D Arcade Game Canvas visual
│       └── certificates/
│           └── cert-placeholder.svg         # Clean certificate credential badge
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                        # Responsive navigation with active scroll spy
│   │   ├── Hero.jsx                          # Name, intro, developer terminal & CTAs
│   │   ├── About.jsx                         # USJP academic background & pillars
│   │   ├── Skills.jsx                        # Categorized technical abilities
│   │   ├── Projects.jsx                      # Projects showcase & category filter
│   │   ├── ProjectCard.jsx                   # Reusable interactive project card
│   │   ├── Certificates.jsx                  # Credentials & learning roadmap
│   │   ├── Contact.jsx                       # Interactive form & direct channels
│   │   └── Footer.jsx                        # Copyright, quick links & back-to-top
│   ├── data/
│   │   ├── portfolioData.js                  # Personal info, projects, links, certificates
│   │   └── skillsData.js                     # Categorized technical skills
│   ├── styles/                               # Modular component CSS stylesheets
│   │   ├── Navbar.css
│   │   ├── Hero.css
│   │   ├── About.css
│   │   ├── Skills.css
│   │   ├── Projects.css
│   │   ├── Certificates.css
│   │   ├── Contact.css
│   │   └── Footer.css
│   ├── App.jsx                               # Root application container
│   ├── index.css                             # Global styles, dark theme tokens & reset
│   └── main.jsx                              # React DOM mount point
├── index.html                                # HTML shell with meta tags & fonts
├── package.json
└── vite.config.js
```

---

## 🛠️ How to Run Locally

1. **Install dependencies** (already installed in workspace):
   ```bash
   npm install
   ```

2. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000` (or the port Vite outputs).

3. **Build for production**:
   ```bash
   npm run build
   ```
   Generates optimized assets in the `dist/` directory.

4. **Preview the production build**:
   ```bash
   npm run preview
   ```

---

## 📝 Customizing Your Data

All your portfolio data is separated into clean, easy-to-edit JavaScript data files:

1. **Personal Information & Projects**:
   Open `src/data/portfolioData.js` to modify:
   - Bio and introduction
   - Project titles, links, descriptions, and highlights
   - Social profile links (GitHub & LinkedIn)
   - Certificates and credentials

2. **Technical Skills**:
   Open `src/data/skillsData.js` to add or update:
   - Languages (JavaScript, C/C++, Python, Java, etc.)
   - Frontend & Backend technologies
   - Tools & Systems

3. **Resume / CV**:
   Replace `public/assets/Sulaksan_CV.pdf` with your actual PDF resume.
