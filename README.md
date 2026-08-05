<div align="center">

# 🖼️ Museum Landing Page

A responsive single-page website for the National Art Museum of Ukraine.  
The project presents exhibitions, events, an art gallery, museum information, contacts, and an email subscription form.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](#)
[![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat&logo=sass&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](#)
[![Parcel](https://img.shields.io/badge/Parcel-21374B?style=flat&logo=parcel&logoColor=white)](#)
[![BEM](https://img.shields.io/badge/BEM-000000?style=flat&logo=bem&logoColor=white)](#)
[![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint&logoColor=white)](#)
[![Stylelint](https://img.shields.io/badge/Stylelint-263238?style=flat&logo=stylelint&logoColor=white)](#)

[Live Demo](#live-demo) · [Features](#features) · [Technologies](#technologies) · [Installation](#installation-and-usage)

</div>

---

## About

Museum Landing Page is a responsive website created for the National Art Museum of Ukraine.

The page allows visitors to explore current exhibitions and events, browse the museum gallery, check opening hours and contact information, and subscribe to museum updates.

The layout was built from a Figma design and adapted for mobile, tablet, and desktop screens.

---

## Live Demo

[Open the live website](https://luchali.github.io/landing-page-museum/)

---

## Features

- Responsive layout for mobile, tablet, and desktop devices
- Header with a full-screen navigation menu
- Background page scrolling is disabled while the menu is open
- Smooth navigation between page sections
- Current exhibitions and events section
- Interactive gallery for museum artwork
- Museum opening hours and contact information
- Email subscription form
- Email input is cleared after successful form submission
- Back-to-top navigation
- Semantic HTML structure
- BEM naming methodology

---

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| SCSS | Styling, nesting, variables, mixins, and responsive layout |
| JavaScript (ES6) | Menu behavior and subscription form handling |
| CSS Grid | Main responsive layouts |
| Flexbox | Alignment and component layouts |
| BEM | CSS class naming methodology |
| Parcel | Development server and project bundling |
| ESLint | JavaScript code quality |
| Stylelint | SCSS code quality |
| GitHub Pages | Project deployment |

---

## Project Structure

```text
landing-page-museum/
├── src/
│   ├── fonts/
│   ├── images/
│   │   ├── icons/
│   │   └── pictures/
│   ├── scripts/
│   │   ├── lib/
│   │   └── main.js
│   ├── styles/
│   │   ├── blocks/
│   │   ├── utils/
│   │   ├── _fonts.scss
│   │   ├── _typography.scss
│   │   ├── _utils.scss
│   │   └── main.scss
│   └── index.html
├── package.json
└── README.md
```

---

## Main Sections

- **Header** — museum title, logo, navigation menu, and ticket button
- **Events** — current exhibitions and lecture information
- **Gallery** — museum artwork displayed in responsive layouts
- **Subscription** — email form for museum news and updates
- **Footer** — opening hours, contacts, social links, and navigation

---

## Responsive Design

The website is optimized for:

- Mobile devices
- Tablets
- Desktop screens

The content, navigation, gallery, typography, and spacing adapt to different screen sizes.

---

## Installation and Usage

### 1. Clone the repository

```bash
git clone https://github.com/luchali/landing-page-museum.git
cd landing-page-museum
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

### 4. Run linters

```bash
npm run lint
```

### 5. Build the project

```bash
npm run build
```

---

## Author

Alina Luchytska — frontend developer.

---

<div align="center">

If you found this project useful, consider giving it a star ⭐

</div>
