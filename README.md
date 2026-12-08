# FBI Association – Website

React 18 + Vite + React Router v6, plain CSS (no UI framework). Theme colours are taken from the FBI logo.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit
| What | File |
|---|---|
| All text (vision, mission, values, awards, activities, FAQ) | `src/data/content.js` |
| Phone, email, WhatsApp number, address | `SITE` in `src/data/content.js` (**placeholders – replace before launch**) |
| Group list on the Groups page | `GROUPS` in `src/data/content.js` (empty = "groups are forming" message) |
| Colours, fonts, spacing | CSS variables at the top of `src/styles/global.css` |
| Logo | `src/assets/fbi-mark.png` (header/footer), `src/assets/fbi-logo-full.jpg` (full logo), `public/favicon.png` |

## Pages
`/` Home · `/about` About · `/enrollment` Enrollment · `/groups` Groups · `/events` Events · `/contact` Contact

## Forms
The Enrollment and Contact forms validate on the client, then open WhatsApp with the enquiry pre-filled
(number from `SITE.whatsapp`). To send to a backend or email service instead, replace the `TODO` in
`src/pages/Enrollment.jsx` and `src/pages/Contact.jsx`.

## Hosting
Clean URLs (`/about`) need the host to serve `index.html` for every route
(Vercel: `vercel.json` is included; Netlify: `public/_redirects`; Apache/cPanel: `public/.htaccess`).
If the host can't do that (e.g. plain cPanel without .htaccess), build with hash URLs:
```bash
VITE_ROUTER=hash npm run build
```
