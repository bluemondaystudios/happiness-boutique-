# Happiness Boutique

The official website for Happiness Boutique, a fashion and wedding-dress-hire business at Kgwale Complex, Jane Furse.
Live at https://www.janefursehappinessboutique.co.za (GitHub Pages, custom domain in `CNAME`).

## Structure

Plain static site, no build step. Edit and push.

- `index.html`: the whole one-page site (hero, hire combos, gallery, how it works, enquiry form, visit)
- `assets/css/styles.css`: styles. Brand colours and fonts are defined at the top as CSS variables
- `assets/js/main.js`: mobile menu, gallery filter and lightbox, and the enquiry form (it opens WhatsApp with a pre-filled message)
- `assets/img/dress.svg`: the dress illustration, taken from the business card artwork
- `assets/img/gallery/`: gallery photos (`name.webp` full size, `name-sm.webp` thumbnail)

## Adding a gallery photo

1. Save two WebP files into `assets/img/gallery/`: roughly 900px tall (`my-dress.webp`) and 640px tall (`my-dress-sm.webp`).
2. Copy one of the `<li>` lines inside `<ul class="gallery">` in `index.html` and update the file names, caption, alt text and `data-cat` (`traditional`, `occasion` or `branded`).

## Contact details

Phone/WhatsApp number: `+27 76 977 5069`. If it changes, search `index.html` for `27769775069` / `977 5069`, and update `WHATSAPP` in `assets/js/main.js`.
