# KARTHIKEYAN — Personal Developer Portfolio

A modern, minimalist, dark-themed personal developer portfolio built with **React**, **Vite**, and **Tailwind CSS v4**, designed for fast recruiter scanning, smooth interactive transitions, and zero backend dependencies.

---

## ✨ Key Features

- **Custom `ARTIST → ART → KARTHIKEYAN` Intro Sequence:**
  - Smooth Z-axis 3D pan-in of `ARTIST`, flicker fade-out of `IST` leaving `ART`, dual-edge expansion of `K` and `HIKEYAN` in crisp white, and final transition to the unified `KARTHIKEYAN` wordmark.
  - Font-gated start (`document.fonts.load`) using locally bundled `@fontsource` webfonts (`Syne`, `Inter`, `JetBrains Mono`) so there is zero font-swap flash.
- **Non-Scrollable Home-Hub SPA Architecture:**
  - The landing screen stays anchored at **Home**, with navigation visible strictly on Home and a pinned **`← Back to Home`** action inside every section (`TopBar`), plus `Escape` key and browser `Back` / `Forward` (`History API` `popstate`) support.
- **Lightweight Obsidian & Deep-Purple Glassmorphism:**
  - Pure layered CSS radial gradients and translucent plum-violet glass surfaces (`GlassCard`) tuned for zero zoom or compositing lag.
- **100% Local Assets & Single-Source Data Layer:**
  - All typography (`@fontsource`), profile & project images (`src/assets/`), brand logos (`SkillIcon`, `ContactIcon`), and downloadable CV (`public/Karthikeyan_G_Resume.pdf`) are bundled or served locally with zero external CDN links.
  - All personal content is managed in [`src/data/portfolioData.js`](src/data/portfolioData.js) for quick updates without editing UI components.

---

## 🧩 Sections

1. **Home (`HeroSection`):** Animated `KARTHIKEYAN` centerpiece, rotating role titles (`Java Full-Stack Developer` → `Aspiring Software Engineer` → `CSE Student`), centered `Resume` & `See My Works` CTA buttons, plain-text `Contact` top-right, and perimeter edge navigation across all devices.
2. **About Me (`AboutSection`):** Profile portrait, narrative ("Behind the Code."), and recruiter snapshot highlights.
3. **Skills & Tools (`SkillsSection`):** Categorized cards (`Programming Languages`, `Frontend Development`, `Backend Development`, `Databases`, `Developer Tools`, `CS Fundamentals`) with local SVG logos plus **Coding Profile** (`LeetCode`).
4. **Projects (`ProjectsSection`):** Browser-framed uncropped project showcases (`Online Job Portal System`, `WhatsApp Web Clone`) with tech stacks, technical highlights, GitHub links, and live demos.
5. **Experience (`ExperienceSection`):** Virtual Internship timeline (`TheSmartBridge` MERN Full-Stack Intern) with responsibilities, stack tags, and credential ID.
6. **Education (`EducationSection`):** Academic details (`BE, Computer Science & Engineering` — `Mahendra Engineering College`, `CGPA: 9.18 / 10`; `Senior Secondary (XII)` — `SRM Hr. Sec. School`).
7. **Achievements & Certifications (`AchievementsSection`):** Verified certifications (`HackerRank Frontend Developer (React)`, `NPTEL Programming in Java — Elite 98%`, `Infosys Springboard DSA`, `Python Foundation`, `C Programming`) and competition awards (`VIZORA UI&UX Design Competition — 2nd Prize`).
8. **Resume (`ResumeSection`):** Direct PDF download, open-in-tab view, and inline desktop PDF preview wired to `public/Karthikeyan_G_Resume.pdf`.
9. **Contact (`ContactSection`):** Internship availability banner, direct `mailto:` + one-click `Copy Email`, `LinkedIn`, `GitHub`, and `Location`.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, JavaScript (ES Modules)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography:** `@fontsource/syne`, `@fontsource/inter`, `@fontsource/jetbrains-mono`

---

## 📁 Project Structure

```text
portfolio/
├── public/
│   ├── favicon.svg                  # Custom K monogram browser tab icon
│   └── Karthikeyan_G_Resume.pdf     # Downloadable & previewable PDF resume
├── src/
│   ├── assets/                     # Locally bundled images (profile & project screenshots)
│   ├── components/
│   │   ├── effects/
│   │   │   └── AmbientBackground.jsx
│   │   ├── layout/
│   │   │   ├── FloatingNav.jsx     # Universal Home perimeter edge navigation
│   │   │   └── TopBar.jsx          # Home Contact action & pinned section Back to Home bar
│   │   ├── sections/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── AboutSection.jsx
│   │   │   ├── SkillsSection.jsx
│   │   │   ├── ProjectsSection.jsx
│   │   │   ├── ExperienceSection.jsx
│   │   │   ├── EducationSection.jsx
│   │   │   ├── AchievementsSection.jsx
│   │   │   ├── ResumeSection.jsx
│   │   │   └── ContactSection.jsx
│   │   └── ui/
│   │       ├── ContactIcon.jsx     # Local vector icons for Contact & Coding Profiles
│   │       ├── GlassCard.jsx
│   │       ├── SectionHeader.jsx
│   │       └── SkillIcon.jsx       # Local vector logos for technical skills
│   ├── data/
│   │   └── portfolioData.js        # Central single source of truth for all content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Karthikeyan-gv/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## 🔄 Updating Portfolio Content

- **Text, Skills, Projects, Experience, Education & Links:** Edit [`src/data/portfolioData.js`](src/data/portfolioData.js).
- **Resume PDF:** Replace [`public/Karthikeyan_G_Resume.pdf`](public/Karthikeyan_G_Resume.pdf) with your updated file.
- **Images:** Place updated photos/screenshots in [`src/assets/`](src/assets) and import them in `src/data/portfolioData.js`.

---

## 📬 Contact

- **Email:** karthikeyan15786@gmail.com
- **GitHub:** [github.com/Karthikeyan-gv](https://github.com/Karthikeyan-gv)
- **LinkedIn:** [linkedin.com/in/karthikeyangv](https://www.linkedin.com/in/karthikeyangv)
- **LeetCode:** [leetcode.com/u/Karthikeyan-gv](https://leetcode.com/u/Karthikeyan-gv/)
- **HackerRank:** [hackerrank.com/karthikeyangv](https://www.hackerrank.com/karthikeyangv)
