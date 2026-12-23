# izuchukwu.ca — Portfolio

Live site: https://izuchukwu.ca

The portfolio of Izuchukwu Christian Ahamefuna (Chris), an AI digital marketing and app builder in Toronto, Canada. It presents seven live products with case-study pages, a UI/UX design hub, a skills and tools showcase, a proof layer, and a data analytics case study. Every product linked from the site is live, so the work can be opened and tried directly.

## What is inside

- public/index.html — homepage with the seven live products, services, process, and contact
- public/work/ — case-study pages for Skillzversity, The Watchman's Diary, Heroes Schools, Evangelism Mobilization Network, the Voter Assistant, Elajuase, and Strip of Gaza, plus the funnel-leaks analytics case study with its aggregate data and SQL appendix
- public/design/ — UI/UX design hub with a design-kit page per product
- public/skills/ — skills and tools showcase
- public/verify/ — proof layer explaining how to verify authorship of the live products
- src/build.js and src/kits.js — page and design-kit generators
- src/server.js — the production server
- EXCLUDED-BINARIES.md — inventory of the images, PDFs, and video served by the live site but not stored in this repository

## Stack

- HTML, CSS, and vanilla JavaScript for the pages, with light and dark themes
- Node.js standard library only for the build scripts and server, with no npm dependencies
- Contact form endpoint with a honeypot field, rate limiting, and email delivery through the local mail server
- Static file serving with cache headers, security headers, and video range support

## Run it locally

- Build the pages: npm run build
- Start the server: npm start, then open http://127.0.0.1:8791

The pages reference images and design-kit PDFs that live on the production site. Those binary files are listed in EXCLUDED-BINARIES.md and are intentionally not in this repository, so a local run shows the full layout and copy with image placeholders where the media would load.

## Related work

- Analytics case study: https://izuchukwu.ca/work/funnel-leaks/
- Skillzversity, the online learning business Chris leads: https://skillzversity.com
- Contact: christian@skillzversity.com
