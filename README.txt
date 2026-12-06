# Troks Detailing - Website

A responsive website for Troks Detailing, an auto detailing studio (polishing, ceramic coating and interior cleaning) in Riga, Latvia. Built from scratch with HTML, CSS and vanilla JavaScript, without frameworks.

**[Live site](https://YOUR-USERNAME.github.io/troks-detailing/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

<p align="center">
  <img src="screenshots/home-desktop.png" width="49%" alt="Home page, desktop"/>
  <img src="screenshots/reviews-desktop.png" width="49%" alt="Google reviews section, desktop"/>
</p>
<p align="center">
  <img src="screenshots/booking-mobile.png" width="24%" alt="Price list and booking, mobile"/>
  <img src="screenshots/home-mobile.png" width="24%" alt="Home page with contact bar, mobile"/>
</p>

## Features

- **Interactive price list** - 16 services in 4 categories; prices change with the car size (sedan, wagon, SUV, large SUV) and the total updates live
- **Booking form** - custom calendar, time slots and validation; the request is sent via WhatsApp or email, or copied
- **Photo quote** - customers can add up to 4 photos; on phones they are shared together with the request
- **Before / after slider** - drag to compare, with a short automatic demo when it scrolls into view
- **Portfolio gallery** - masonry grid with a full-screen lightbox and keyboard navigation
- **Google reviews** - rating badge and an auto-sliding review carousel
- **Map and contacts** - location card with Google Maps link and directions, call / SMS / WhatsApp menu, social links in the top bar
- **Three languages** - Latvian, Russian and English with an instant switcher (no page reload)
- **Mobile contact bar** - Call, WhatsApp and Book buttons fixed at the bottom of the screen on phones
- **SEO** - page titles and descriptions, Open Graph tags, JSON-LD (business, rating, FAQ), sitemap and robots.txt
- **Accessibility** - skip link, visible keyboard focus, ARIA labels, keyboard-friendly calendar, gallery and FAQ, reduced-motion support
- **Optional analytics** - click tracking (calls, WhatsApp, bookings, etc.) with Google Analytics 4, enabled only after cookie consent
- **Easy to edit** - prices, reviews, contacts and FAQ live in one file (`content.js`)
- **No dependencies** - plain HTML, CSS and JavaScript, only Google Fonts loaded externally

## Tech stack

| Part | Technology |
|------|------------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Interactivity | Vanilla JavaScript |
| Fonts | Manrope |
| Hosting | GitHub Pages |

## Project structure

```
troks-detailing/
├── index.html      # Home
├── par-mums.html   # About us
├── cenas.html      # Price list and booking
├── darbi.html      # Portfolio gallery
├── kontakti.html   # Contacts, map, FAQ
├── content.js      # Editable content: services, prices, reviews, contacts, FAQ
├── i18n.js         # Russian and English translations
├── script.js       # All scripts
├── style.css       # All styles
├── sitemap.xml
├── robots.txt
├── .htaccess       # Old URL redirects (Apache hosting only)
├── README.txt      # Editing guide (Latvian)
├── foto/           # Images
└── screenshots/    # README images
```

## Running locally

No build step needed. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/YOUR-USERNAME/troks-detailing.git
cd troks-detailing
```

## Editing content

- Prices, services, reviews, contacts and FAQ: `content.js`
- Russian and English texts: `i18n.js` (the key is the exact Latvian text; if you change a Latvian text, change its key too)
- Analytics: set `ga4: 'G-XXXXXXXXXX'` in `content.js` to turn on tracking and the cookie notice

## Roadmap

- [ ] Deliver booking requests automatically (email service or booking system)
- [ ] Privacy policy page
- [ ] Separate Russian and English pages for search engines
- [ ] Custom domain (troksdetailing.lv)

## Credits

Website by **Kristaps** - [GitHub](https://github.com/Dizmaures) · [LinkedIn](https://www.linkedin.com/in/kristapsxzarins/)

All photos belong to Troks Detailing and are used with permission. They may not be reused without consent.
