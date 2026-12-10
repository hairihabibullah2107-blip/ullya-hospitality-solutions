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
7. Complete a live end-to-end test of the authenticated admin dashboard on PHP + MySQL before launch. GitHub Pages preview cannot run the CMS backend.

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


## ULLYA Admin CMS (Hostinger PHP + MySQL)

The repository now includes a CMS implementation intended for Hostinger PHP + MySQL. It still requires local and target-host end-to-end verification before production use:
- `admin.html`: password-protected content dashboard.
- `api/`: PHP authentication, content, upload and admin endpoints.
- `database/install.sql`: MySQL tables.
- `private/config.example.php`: configuration template; keep the real `private/config.php` outside public Git.
- `uploads/`: uploaded portfolio and product images.
- `assets/cms-public.js`: reads published CMS content and renders it on public pages when the site is served from a PHP-enabled host.

### Required deployment steps
1. Purchase/activate Hostinger web hosting with PHP 8.1+ and MySQL/MariaDB. GitHub Pages alone cannot run this CMS.
2. Create a MySQL database and database user in hPanel. Import `database/install.sql` using phpMyAdmin.
3. Upload the website files to the hosting document root (usually `public_html`). Do not upload `private/config.example.php` as live credentials.
4. Copy `private/config.example.php` to `private/config.php` on the server. Fill in the Hostinger database host, database name, database user, database password, and a long random setup key. Keep the `private/` directory protected.
5. Make sure `api/` and `uploads/` are writable only as required by PHP; keep PHP execution disabled in `uploads/`.
6. Open `/admin.html`, choose “Aktivasi admin pertama kali”, and create a unique username and temporary PIN (6–12 digits). Setup is intended to run only once.
7. Change the temporary credentials from Informasi Website → Keamanan akun administrator before launch.
8. Test login, create a draft service, upload an image, publish a test update, and verify it appears on the public pages. Remove test content before launch.
9. Enable HTTPS in hPanel and use the website only over HTTPS.

### Free local testing before buying hosting

You can test the complete PHP + MySQL CMS on your own computer first. No paid hosting is needed for this stage.

1. Install **XAMPP** (Apache, PHP and MariaDB) on your computer and start Apache + MySQL.
2. Copy the repository website folder into XAMPP's `htdocs`, for example `htdocs/ullya-hospitality-solutions/`.
3. Open phpMyAdmin at `http://localhost/phpmyadmin`, create a database named `ullya_cms`, then import `database/install.sql`.
4. Copy `private/config.example.php` to `private/config.php`. For a local-only test, set the database name to `ullya_cms`, database user to `root`, password to an empty string if that is your local XAMPP default, and set a long random local setup key. Never commit `private/config.php` to GitHub.
5. Open `http://localhost/ullya-hospitality-solutions/admin.html`, choose **Aktivasi admin pertama kali**, and create a temporary test account with your own local-only username and PIN. Never publish test credentials or reuse them on a public website.
6. Test every admin action, then verify that published changes appear on the public pages served from the same local folder.
7. After testing, delete the test database and local test credentials. When moving to production, create a new unique administrator username and PIN.

The GitHub Pages preview can still be used to inspect the public static pages, but its admin CMS cannot save data because Pages does not execute PHP. The local XAMPP test is the no-cost way to validate the admin + database workflow before paying for hosting.

### Important deployment boundary
The GitHub Pages URL is static hosting and cannot execute the PHP API or persist content in MySQL. Until the same site is uploaded to Hostinger and configured, the admin dashboard will show that the CMS is not active and the public website will continue to show its existing static content. The repository does not contain production database credentials, a default administrator account, or a reusable test PIN. Create the first administrator through the one-time setup screen.

### CMS content types
- Services: service title, category, summary and detailed bullet points.
- Pricing: package title, price, currency and billing period.
- Products / Academy: learning products, modules and course pricing.
- Portfolio: project image, title, category and description.
- Updates: announcements and news.
- Website information: homepage headline/description, email, WhatsApp, address, footer text and announcement banner.

Uploaded image types are limited to JPEG, PNG and WebP, up to 5 MB per image. The dashboard supports draft/published status, edit and delete operations. Published CMS entries are displayed in the corresponding public-page content sections; the original static page sections remain intact.


## Inquiry inbox and client logo management

The CMS now includes two additional publishing workflows:
- **Client & Brand Logos**: create a `client` content item, upload the approved client logo (JPG/PNG/WebP), and publish it. Published logos appear in the selected relationships section on the homepage, About and Portfolio pages. Only publish real client marks when ULLYA has permission to display them; demo names/logos must not be presented as actual clients.
- **Inquiry inbox**: the public Contact form posts to `api/inquiry.php`; valid submissions are stored in MySQL and visible to authenticated administrators in **Permintaan Masuk**. Administrators can classify each inquiry as New, Contacted, Qualified or Closed. The public endpoint applies same-origin checking, input validation, a honeypot field and a per-IP submission limit. It does not send email notifications; staff review and reply from the dashboard or their email client.

The database installer includes the `cms_leads` table. If the database was installed before this addition, import the updated `database/install.sql` again (the statements use `CREATE TABLE IF NOT EXISTS`) to add the missing table. The hosting readiness checker now verifies PHP 8.1+, PDO MySQL, fileinfo, mbstring, database connection, CMS tables and upload permissions.

**Important:** these features run only on a PHP + MySQL host such as a configured Hostinger plan. GitHub Pages is a static preview and cannot execute `api/inquiry.php`, `api/leads.php`, or the CMS backend. No live inquiry storage, login, image upload or publishing should be claimed until the site has been installed and end-to-end tested on the hosting account.


For non-technical production installation on Hostinger, follow [PANDUAN-HOSTINGER.md](PANDUAN-HOSTINGER.md). The guide uses hPanel File Manager and phpMyAdmin; it does not require XAMPP.
