# Rosewood Studio — Salon Demo Website

A simple, responsive website demo for a fictional hair, nail and beauty salon, built with plain HTML, CSS and JavaScript.

**Demo site, not a real business.**

## Live Demo

https://rildo-tola.github.io/salon-demo/

## About the Project

Rosewood Studio is a fictional salon created as a frontend demonstration project, adapted from the earlier Palm & Pepper restaurant layout.

It uses a warm rosewood, beige, nude pink and cocoa colour palette defined with CSS `:root` variables.

## Sections

- **Hero:** Left-aligned introduction on a nude pink background with cocoa text and a large salon photograph.
- **Services & Prices:** Simple dotted-line price list (no cards or filter buttons) covering hair wash, pedicure, manicure, braids and gele tying.
- **Gallery:** Six photographs showing the salon interior and each service.
- **Location & Hours:** Sample address, contact details, opening hours and an inactive WhatsApp placeholder.

## Features

- Plain HTML5, CSS3 and vanilla JavaScript (no frameworks or build step).
- Mobile hamburger menu with keyboard Escape support.
- All colours driven by CSS `:root` variables.
- Automatic copyright year.
- WhatsApp link kept inactive until a real number is added to `js/main.js`.

## Project Structure

```text
salon-demo/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── box braids.jpg
│   ├── gele.jpg
│   ├── hair wash.jpg
│   ├── hero.jpg
│   ├── manicure.jpg
│   ├── pedicure.jpg
│   └── salon interior.jpg
└── README.md
```

## Running Locally

1. Clone or download this repository.
2. Open the folder in VS Code.
3. Open `index.html` in a browser or using Live Server.

No build process or package installation is required.

## Notes

- **Demo site, not a real business.**
- All service prices, location details, opening hours, phone number and email address are sample placeholders.
- `salonWhatsAppNumber` in `js/main.js` is intentionally left empty (`""`).

## Author

Rildo Tola

GitHub: https://github.com/rildo-tola
