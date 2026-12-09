# ULLYA HOSPITALITY SOLUTIONS

A responsive public website for ULLYA Hospitality Solutions, designed to help hotel, villa and accommodation operators understand service pathways and prepare a relevant inquiry.

## Public pages
- Home: guided Property Solution Planner and hospitality technology ecosystem explainer.
- Services: Property Management VA & Operations; OTA & PMS Solutions; GDS & Corporate Distribution Readiness; Hospitality Training & Consultancy; Digital Marketing & Lead Generation.
- About, Pricing, Portfolio, OTA Academy and Contact.
- Branded 404 page, favicon, responsive logo system, canonical metadata, Open Graph metadata, sitemap and robots directives.
- Mobile navigation with keyboard dismissal, focus-visible states, active-page indication and reduced-motion support.

## Brand system
- `assets/ullya-logo-color.svg`: transparent horizontal full-color lockup.
- `assets/ullya-symbol.svg`: emblem-only asset for favicon and compact placements.
- Header uses full lockup; footer and favicon use emblem-only artwork.
- CSS supports solid white and black variants; header logo theme adapts to dark backgrounds.

## Property Solution Planner
The homepage planner is an educational lead-qualification experience. It gathers property type, unit count, distribution setup, PMS status and the visitor's main priority. It creates a client-side solution brief for the visitor to copy and include in an inquiry.

It does not create a paid order, reserve a service, check live inventory, connect to a GDS/PMS/OTA, or submit data to a server. Planner information is not stored by this static website.

## GDS service scope
The website describes GDS readiness assessment and implementation coordination as a consultancy service. Actual GDS connectivity requires eligible provider access, contracts, a compatible PMS/CRS or connectivity partner, technical setup and applicable third-party fees. The website does not claim that ULLYA currently operates a live GDS connection.

## Portfolio integrity
Portfolio images are illustrative hospitality photography and service scenarios. They are not represented as verified client projects, completed work or client endorsements. Client names and logos should only be published after the work and permission to display them are confirmed.

## Deployment
This repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

Public URL:
https://hairihabibullah2107-blip.github.io/ullya-hospitality-solutions/

## Pre-launch items still requiring owner confirmation
1. Replace the official email and WhatsApp placeholders on Contact.
2. Confirm all service descriptions, pricing, currency and availability.
3. Confirm any experience metrics before publishing them; unconfirmed figures are not included in the current About copy.
4. Add approved real client work only when supporting evidence and publication permission are available.
5. Connect a secure form backend/CRM if inquiries should be stored and routed automatically.
6. Add a privacy notice and consent wording before collecting personal information.
7. Configure a real, authenticated admin system before enabling content editing. `admin.html` is currently an information page, not an authenticated dashboard.

## Technical notes
- Static HTML, CSS and JavaScript; no build step required.
- The Property Solution Planner and contact message preparation run in the visitor's browser only.
- The contact form copies an inquiry message locally; it does not deliver or store submissions on a server.
- Google Fonts and Unsplash imagery load externally and require an internet connection.

## Typography and font licensing
All website pages use typefaces loaded from the official Google Fonts CSS API:
- **Playfair Display** — editorial headlines and prominent titles.
- **Manrope** — navigation, labels and selected interface headings.
- **DM Sans** — body copy, forms and general interface text.

The font families are open-source and published under the SIL Open Font License (OFL) 1.1. The font files are served by Google Fonts; this repository does not bundle modified or redistributed font binaries. Each font family remains subject to its own license text and conditions. The OFL permits embedding and use with software, including websites, subject to its terms; font software itself must not be sold on its own.

Official references:
- Google Fonts license guidance: https://googlefonts.github.io/gf-guide/license-file
- DM Sans source and license: https://github.com/googlefonts/dm-fonts
- Manrope source and license: https://github.com/googlefonts/manrope
- Playfair Display source and license: https://github.com/clauseggers/Playfair-Display

