# SiteMorph AI — Interactive Website Builder & Exporter

> Create, customize, save, and **download real standalone websites** (`index.html`, `style.css`, and `script.js`) using pure **HTML**, **CSS**, and **beginner-friendly vanilla JavaScript**.

![Tech Stack](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat&logo=javascript&logoColor=black)

> **Note:** SiteMorph AI is a frontend-only website builder playground — no backend, no database, no paid APIs, and no frameworks required.

---

## Features

- **Real Website Export (`Download My Website`)**
  - Generates a standalone **`index.html`**, **`style.css`**, and **`script.js`** matching all customizations.
  - Preserves selected template, edited text, theme colors, primary accent, font style, button shape, layout alignment/columns, visible sections, and uploaded hero images (embedded as offline Data URLs).
  - Contains **no** SiteMorph editor interface — works completely independently in any browser.
  - Includes a **Download All 3 Files** action plus individual download buttons and a live source-code preview modal.
- **3 Distinct Starting Templates**
  - **Restaurant** (*Saffron & Ember*)
  - **Gym** (*Apex Pulse Fitness*)
  - **Creative Agency** (*Studio Vektor*)
- **Full Visual & Content Customization**
  - Themes: Light, Dark, Luxury, Minimal
  - Primary color picker + quick swatches
  - Typography: Sans Serif, Serif, Monospace
  - Button styles: Rounded, Square, Pill
  - Editable website text (brand, kicker, headline, description, buttons, section title, footer)
  - Optional hero image upload (`FileReader`)
  - Layout options (Left/Center hero, 2/3-column cards)
  - Section visibility toggles (Highlights, Cards, Footer)
- **Undo & Redo** — Step backward and forward through recent edits.
- **Save Project & My Designs** — Save multiple named projects to `localStorage`, load any saved project, or delete old ones.
- **Responsive Device Preview** — Desktop, Tablet, and Mobile preview frames.
- **Design Summary & Copy** — Generate and copy a clean specification summary.

---

## Project Structure

```text
SiteMorph-AI/
├── index.html   # Page structure, builder studio controls, and export modal
├── style.css    # Dark navy SaaS theme, gradients, glassmorphism, responsive layout
├── script.js    # Builder state, undo/redo, My Designs, FileReader, and Blob file exporter
└── README.md    # Documentation and usage guide
```

---

## How to Run Locally

1. Open the `SiteMorph-AI` folder.
2. Double-click `index.html` to launch the studio in any modern browser (or use VS Code **Live Server**).

## How to Use an Exported Website

1. Customize your template in the **Design Studio**.
2. Click **Download My Website**.
3. Save `index.html`, `style.css`, and `script.js` into the **same new folder** (for example, `my-site/`).
4. Double-click the downloaded `index.html` — your finished website runs completely independently with zero dependency on SiteMorph AI.

---

## Before Publishing

Update the placeholder links in the **Contact** section of `index.html`:
- Replace `mailto:your-email@example.com` with your real email.
- Replace the GitHub and LinkedIn placeholder links with your real profile URLs.
