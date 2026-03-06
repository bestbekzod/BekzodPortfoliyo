# Bekzod Mirodilov — Portfolio

A modern, fully-featured personal portfolio website built with **Vite + React + Tailwind CSS**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## ✨ Features

- 🌙 **Dark / Light Mode** — persists in localStorage, respects system preference
- 📊 **Animated Counters** — stats count up when scrolled into view
- 🔍 **Project Search** — live search + filter by category
- 📝 **Form Validation** — real-time validation with error messages & toast notifications
- 📈 **Reading Progress Bar** — amber progress bar at top of page
- ⬆️ **Scroll To Top** — smooth floating button appears after scrolling 400px
- 🎞️ **Scroll Animations** — FadeIn component with direction & delay support
- 📱 **Fully Responsive** — mobile hamburger menu, fluid typography
- ⚡ **Skill Bars** — animated fill triggered by scroll position
- 🎨 **Per-project accent colors** — each project card has its own color

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed nav with scroll-aware blur
│   ├── ThemeToggle.jsx     # Animated dark/light toggle switch
│   ├── Home.jsx            # Hero section with stats grid
│   ├── About.jsx           # Skills, experience, education
│   ├── Projects.jsx        # Filterable + searchable project grid
│   ├── Contact.jsx         # Validated contact form + toast
│   ├── Footer.jsx
│   ├── FadeIn.jsx          # Scroll-triggered animation wrapper
│   ├── StatCard.jsx        # Animated counter card
│   ├── SkillBar.jsx        # Animated skill progress bar
│   ├── ProjectCard.jsx     # Project card with hover effects
│   ├── InputField.jsx      # Reusable form input with focus state
│   ├── SocialIcon.jsx      # Social link icon button
│   ├── ScrollToTop.jsx     # Floating scroll-to-top button
│   └── ReadingProgress.jsx # Top progress bar
├── context/
│   └── ThemeContext.jsx    # Dark/Light mode context
├── hooks/
│   ├── useInView.js        # IntersectionObserver hook
│   ├── useActiveSection.js # Active nav section tracker
│   ├── useScrolled.js      # Scroll position hook
│   └── useCountUp.js       # Animated number counter hook
├── data/
│   └── index.js            # All portfolio data (edit here!)
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Customization

Edit **`src/data/index.js`** to update:
- Your name, skills, experience, education
- Projects with GitHub/live links
- Social media links

Add your resume at **`public/resume.pdf`**

## 🛠 Tech Stack

- Vite 4
- React 18
- Tailwind CSS 3
- Lucide React Icons
