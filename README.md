# Your website: how it's put together

## Pages
- `index.html` – Home: The 90 Day Hustle challenge, plus a strip of your work
- `about.html` – About you, services, process, tools, clients
- `work.html` – Your portfolio, with filters
- `project.html` – One template for every project (project.html?p=slug)
- `contact.html` – Hire form, direct contact, Support the challenge, sponsor form

## Where to edit (you rarely need the HTML)
| To change... | Edit |
|---|---|
| Name, email, phone, socials, form links, bank/payment details | `data/site.js` |
| Challenge start date, daily log, exchange rate | `data/challenge.js` |
| About text, services, tools, clients, projects | `data/portfolio.js` |
| Colours, fonts, spacing | `assets/css/styles.css` (colours at the top) |

The header and footer are written once, in `assets/js/site.js`, and appear on every page.

## Daily challenge update
Add a line to `days` in `data/challenge.js`:
```js
{ day: 3, title: "Street game at Wuse Market", amountNGN: 32000, note: "₦500 a try, 64 players.", link: "https://..." },
```

## Adding a portfolio project
1. Put images in `assets/img/work/` (JPG/PNG/WebP, about 1600px wide).
2. In `data/portfolio.js`, copy a project block, give it a new `slug`, fill it in.
3. `featured: true` makes it large on the Work page and puts it on Home first.
4. For video work, paste a YouTube embed link (`https://www.youtube.com/embed/VIDEO_ID`) into `video`.

The current projects are drafts with placeholder covers. Replace the images and the overview text.

## Before launch
1. Fill in `data/site.js` (name, contact, socials).
2. Create free forms at formspree.io (luckyNumber, ideas, hire, partner) and paste the links into `forms`.
3. Add bank details or a payment link under `support` if you want them shown. Empty fields stay hidden.
4. Host free: drag the whole folder onto app.netlify.com/drop (or GitHub Pages / Vercel).
5. QR code on buyer cards: `yoursite.com/#lucky`.

## Previewing on your computer
Just double-click `index.html`. Everything works offline except the Google font and the forms.

## The traffic light (home page)
- It follows the time in Abuja: yellow from 5am, green from 12pm, red from 6pm.
- Change the hours or the status lines at the top of `assets/js/traffic.js`.
- Visitors can preview Morning, Day and Night with the buttons. "Live" goes back to real time.
- It spins slowly and pauses when someone hovers over it. People who've turned off animations on their device see it still.

## Fonts
Headings use Pixelify Sans and body text uses Archivo, both from Google Fonts. They need an internet connection. Offline, the browser shows a backup font.
