# Kavisha Kapoor — Modular Personal Portfolio Website

A clean, modular, responsive personal portfolio built strictly with **HTML5, CSS3, and Vanilla JavaScript**.

## Folder Structure

```text
kavisha-portfolio/
├── index.html                  # Main portfolio page (Hero, About, Education, Experience, Skills, Projects, Achievements, Contact)
├── certificates.html           # Dedicated Certificate Vault & Uploader page
├── README.md                   # Project structure & setup guide
├── css/
│   ├── variables.css           # Dark & Light theme CSS custom properties (#081b29 & #00eeff palette)
│   ├── base.css                # Reset, typography, sticky header, footer
│   ├── animations.css          # Keyframes (slideRight, slideLeft, slideTop, glowing ring, radial SVG animations)
│   ├── components.css          # Glowing buttons, theme switcher, glowing cyan-magenta portrait ring
│   ├── sections.css            # Section layouts (Hero, About, Education, Experience Tabs, Skills, Projects, Contact)
│   ├── certificates-page.css   # Styling for the standalone Certificate Vault page
│   ├── modals.css              # Project detail modal, printable CV modal, lightboxes
│   └── responsive.css          # Tablet & mobile breakpoints
├── js/
│   ├── data.js                 # Centralized resume projects & certifications dataset
│   ├── theme.js                # Dark/Light theme toggle with localStorage persistence
│   ├── navigation.js           # Mobile hamburger menu & scroll-spy active link highlighting
│   ├── animations.js           # Typed.js roles, Experience/Leadership tabs, IntersectionObserver scroll reveal
│   ├── modals.js               # Modal controllers & dynamic project detail rendering
│   ├── resume.js               # Printable/PDF-exportable Curriculum Vitae modal
│   ├── contact.js              # Client-side contact form validation
│   ├── main.js                 # Main entry initializer for index.html + avatar uploader
│   └── certificates.js         # Dedicated filter, search, upload & JSON backup controller for certificates.html
└── assets/
    ├── images/
    │   └── profile-placeholder.svg
    └── certificates/           # Place local certificate PNG/JPG/PDF files here
```

## How to Run
1. Extract the ZIP archive.
2. Open `index.html` directly in any browser (or serve with VS Code Live Server).
3. Click **Certificate Vault** in the hero or Achievements section to open `certificates.html` as a separate dedicated page.
