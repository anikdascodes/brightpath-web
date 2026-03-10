# BrightPath Web - SEO-Optimized Business Website

BrightPath Web is a production-style, multi-page business website concept for a fictional digital marketing and web solutions agency.  
The project is designed to demonstrate practical frontend implementation skills for web designer/developer and SEO-focused portfolio roles.

## Business Problem This Site Solves

Many service businesses have websites that look outdated, rank poorly, and fail to convert traffic into qualified leads.  
This project demonstrates how a modern, SEO-focused, conversion-aware website can improve visibility, trust, and lead generation outcomes.

## Tech Stack

- HTML5 (semantic page structure)
- CSS3 (custom reusable design system)
- JavaScript (lightweight interactivity and validation)
- Bootstrap 5 (responsive layout and components)

## Project Structure

```text
brightpath-web/
  index.html
  about.html
  services.html
  case-studies.html
  blog.html
  contact.html
  robots.txt
  sitemap.xml
  assets/
    css/style.css
    js/main.js
    images/
      hero-dashboard.svg
      team-photo.svg
      case-study-visual.svg
```

## Pages Included

- **Home**: Hero, services overview, differentiators, case highlights, testimonials, blog preview, CTA.
- **About**: Company intro, mission/values, team, workflow, CTA.
- **Services**: SEO, web design/development, landing page optimization, maintenance, consultation CTA.
- **Case Studies**: Three detailed cards with challenge-solution-result and modal details.
- **Blog**: Six blog cards with metadata and client-side search/filter controls.
- **Contact**: Validated contact form, business details, map placeholder, FAQ accordion.

## SEO Features

- Unique `<title>` and meta description on each page.
- One `H1` per page with clear heading hierarchy.
- Canonical tags for all pages.
- Open Graph metadata for social sharing.
- JSON-LD schema markup (`Organization`, `LocalBusiness`, `ProfessionalService`, `Blog`, `CollectionPage`).
- Internal links across navigation, footer, and page CTAs.
- SEO-friendly lowercase and hyphenated file names.
- `robots.txt` and `sitemap.xml` included.

## Accessibility and UX Features

- Mobile-first responsive design for phone, tablet, laptop, and desktop.
- Sticky, keyboard-accessible navigation with visible focus states.
- Skip link for keyboard/screen-reader users.
- Good visual contrast and readable typography.
- Reduced-motion support for users with motion sensitivity.
- Clear CTA hierarchy and clean information flow.

## Performance Notes

- Lightweight static architecture (no frontend framework overhead).
- SVG placeholder images to keep file sizes low.
- Minimal JavaScript with progressive enhancement.
- Bootstrap loaded via CDN and custom styles/scripts separated for maintainability.

## How to Run Locally

1. Open the `brightpath-web` folder.
2. Launch `index.html` in a browser, or use any static server.
3. Verify links and page behavior across all pages.

## Deployment Steps

1. Upload the `brightpath-web` directory to any static hosting provider (Netlify, Vercel static, GitHub Pages, Cloudflare Pages, or cPanel hosting).
2. Ensure the production domain matches canonical URLs and sitemap location.
3. Submit `sitemap.xml` in Google Search Console after deployment.
