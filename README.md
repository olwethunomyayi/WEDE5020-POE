# Clean Q Bins – Website

A beginner frontend web development project for **Clean Q Bins**, a professional wheelie bin washing service based in Goodwood, Cape Town, South Africa.

## About the Project

Clean Q Bins offers scheduled and once-off wheelie bin cleaning for residential, commercial, and event properties across Goodwood and the surrounding suburbs. This website provides information about the services, pricing packages, an online booking system, a service enquiry form, and a general contact page with an interactive map.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Landing page with an overview of services and reasons to choose Clean Q Bins |
| About Us | `about.html` | Company story, mission, team, owners, and image gallery with lightbox |
| Services | `services.html` | Residential, commercial, and property manager services with FAQ accordion and search filter |
| Packages | `packages.html` | Weekly, biweekly, and monthly cleaning plans displayed in tabs |
| Book Now | `booking.html` | Checkout form with billing details, card/EFT payment toggle, and JavaScript validation |
| Enquire | `enquiry.html` | Service enquiry form with dynamic pricing response |
| Contact | `contact.html` | Contact form with email integration, interactive Leaflet map, and business details |

## Technologies Used

- **HTML5** – Semantic markup and form elements
- **CSS3** – External stylesheet with Flexbox, CSS Grid, media queries, and transitions
- **JavaScript** – DOM manipulation, form validation, interactive components
- **Leaflet.js** – Interactive map on the contact page (loaded via CDN)

## Features

### CSS Styling
- External stylesheet (`css/style.css`) linked to all pages
- CSS reset for consistent cross-browser rendering
- Typography scale using `rem` and `em` units
- Flexbox header and navigation layout
- CSS Grid for multi-column content areas
- Responsive design with breakpoints at 768px (tablet) and 480px (mobile)
- Hover, focus, and active pseudo-class effects on buttons and links
- Smooth fade-in scroll animations

### JavaScript Interactivity
- **Mobile hamburger menu** – toggles navigation on smaller screens
- **Accordion FAQ** – expandable/collapsible questions on the services page
- **Tabs** – package switching on the packages page
- **Image gallery with lightbox** – click to enlarge images on the about page
- **Search filter** – live filtering of services by keyword
- **Leaflet interactive map** – pinpoints the business location on the contact page
- **Form validation** – client-side validation with error messages on all forms
- **Dynamic content** – enquiry form calculates estimated pricing on submission

### SEO
- Descriptive `<title>` tags with relevant keywords on every page
- `<meta name="description">` tags with compelling, page-specific copy
- `<meta name="keywords">` tags with targeted search terms
- Proper heading hierarchy (`h1` → `h2` → `h3`)
- Descriptive `alt` text on all images
- Internal linking between related pages
- `robots.txt` and `sitemap.xml` for search engine crawlers
- Clean, descriptive URL structure
- Mobile-friendly responsive layout

### Form Functionality
- **Enquiry form** (`enquiry.html`) – collects service interest, validates input, and shows pricing/availability response
- **Contact form** (`contact.html`) – collects name, email, phone, subject, and message; compiles into a `mailto:` link on valid submission
- **Booking form** (`booking.html`) – full checkout with package selection, billing details, card/EFT payment toggle, and validation
- HTML5 validation attributes (`required`, `minlength`, `pattern`, `type`)
- JavaScript client-side validation with inline error messages

## How to View

1. Download or clone the repository.
2. Open `index.html` in any modern web browser.
3. Navigate between pages using the menu.

No build tools or server required — all files run directly in the browser.

## File Structure

```
cleanqbinweb/
├── css/
│   └── style.css
├── images/
│   ├── apartment-block.png
│   ├── bin-worker-arms-crossed.png
│   ├── bin-worker-thumbs-up.png
│   ├── cleaning-staff.png
│   ├── cleanqbins-logo.png
│   ├── commercial-building.png
│   ├── hero-cleaning-supplies.png
│   ├── johan-van-der-merwe.png
│   ├── residential-home.png
│   ├── smelly-bin-worker.png
│   └── thabo-molefe.png
├── js/
│   └── main.js
├── about.html
├── booking.html
├── contact.html
├── enquiry.html
├── index.html
├── packages.html
├── services.html
├── robots.txt
├── sitemap.xml
└── README.md
```

## Changelog

### Part 3 – CSS, JavaScript, SEO, and Form Functionality (June 2026)

#### CSS Styling
- Created external stylesheet `css/style.css` and linked it to all HTML pages
- Added CSS reset for consistent cross-browser rendering
- Established base styles: font family, font size, colour scheme, and spacing
- Applied typography styles using `font-family`, `font-size`, `font-weight`, `line-height`, and `letter-spacing`
- Built layout structures using CSS Flexbox (header, navigation) and CSS Grid (page content, two-column layout, owners grid, gallery grid)
- Added visual styles with `color`, `background-color`, `border`, `box-shadow`, and pseudo-classes (`:hover`, `:focus`, `:active`)
- Implemented responsive design with media queries at 768px and 480px breakpoints
- Used relative units (`rem`, `em`, `%`) for responsive font sizes and spacing
- Added card, accordion, tab, lightbox, and gallery component styles
- Added smooth fade-in scroll animations using CSS transitions

#### JavaScript Enhancements
- Created `js/main.js` and linked it to all HTML pages
- Added mobile hamburger menu toggle for responsive navigation
- Implemented accordion FAQ on the services page for interactive content
- Implemented tab switching on the packages page for easy comparison
- Added image gallery with lightbox on the about page for full-size viewing
- Added search filter on the services page for live content filtering
- Added fade-in on scroll animations using the Intersection Observer API
- Integrated Leaflet.js interactive map on the contact page with a marker for the business location
- Added dynamic pricing response on the enquiry form

#### SEO Optimisation
- Added descriptive `<title>` tags with relevant keywords to all pages
- Added `<meta name="description">` with compelling, page-specific descriptions
- Added `<meta name="keywords">` with targeted search terms for each page
- Ensured proper heading hierarchy with a single `<h1>` per page
- Verified descriptive `alt` text on all images
- Added internal links between related pages
- Created `robots.txt` allowing all crawlers and pointing to the sitemap
- Created `sitemap.xml` listing all pages with last modified dates
- Ensured mobile-friendly responsive layout across all pages

#### Form Functionality
- Created `enquiry.html` with a service enquiry form collecting name, email, phone, service type, number of bins, preferred schedule, and message
- Added JavaScript validation on the enquiry form with inline error messages
- Added dynamic pricing response showing estimated cost and availability on valid enquiry submission
- Updated `contact.html` with a proper contact form including phone number field, subject dropdown, and message textarea
- Added JavaScript validation on the contact form with inline error messages
- Contact form compiles validated input into a `mailto:` link, opening the user's email client with the message pre-filled
- Updated `booking.html` with proper form layout, card/EFT payment toggle, and JavaScript validation for all fields including card number format, expiry date, and CVV
- Added success confirmation messages on booking and contact forms

#### Navigation and Structure
- Added `enquiry.html` link ("Enquire") to the navigation on all pages
- Added hamburger menu button for mobile navigation
- Replaced table-based layouts with CSS Flexbox and Grid layouts
- Added `page-wrapper` class for consistent content width and padding
- Standardised navigation link text across all pages

## Credits

- **Clean Q Bins** – fictional business created for educational purposes
- **Leaflet.js** – open-source interactive map library (https://leafletjs.com)
- **OpenStreetMap** – map tile data (https://www.openstreetmap.org)

## Licence

This project was created for educational purposes as part of a frontend web development assessment.
