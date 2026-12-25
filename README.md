# Vanderpump FX website

The marketing site for Vanderpump FX, a foreign exchange brokerage. Built with Next.js (Pages Router), plain CSS and [Motion](https://motion.dev) for animation. The live site is at https://www.vanderpumpfx.com.

## Running it

Needs Node 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things are

| To change | Look in |
| --- | --- |
| Services, their pages, the menu and the footer links | `src/data/services.js` |
| Industries | `src/data/industries.js` |
| Navigation, account link, quote currencies | `src/data/site.js` |
| Testimonials, clients, contact details | `src/data/sections/` |
| Colours, type, buttons | `src/styles/base.css` |
| Shared animations | `src/components/motion.jsx` |
| Regulatory wording | `src/components/Footer.jsx`, `src/pages/security.jsx` |

Animations respect the visitor's reduced motion setting, and pages stay readable without JavaScript.
