# RoamWild Travel Agency - Frontend Website Assignment

**MANTRA 2026 Summer School**  
**Assignment 1: Frontend Website Design, SEO, Responsiveness & Netlify Hosting**  
**Maximum Marks: 10**

---

## Student Information (Fill this before final submission)
- **Student Name:** ________________________  
- **Registration / Roll Number:** ________________________  
- **Selected Topic:** Travel Website  
- **Submission Date:** 2nd July 2026  
- **Netlify Deployed Live Link:** `https://your-site-name.netlify.app`  
- **GitHub Public Repository Link:** `https://github.com/yourusername/your-repo-name`

---

## 1. Project Overview & Objective
This project is a complete, static website built for **RoamWild**, a boutique premium travel agency. The website satisfies all requirements of the MANTRA 2026 assignment, focusing on high-quality frontend design, mobile responsiveness, search engine optimization (SEO), and dynamic client-side JavaScript interactivity.

The site is built entirely using vanilla **HTML5**, **CSS3**, and **ES6+ JavaScript**, with no heavy frameworks or libraries, ensuring blazing-fast load times.

---

## 2. Pages Included (Minimum 5 Pages)
1. **Home Page (`index.html`):** Features a high-impact responsive hero banner with CTA buttons, agency introduction, a "Why Choose Us" features grid, a trending destinations preview, and a newsletter subscription form.
2. **About Page (`about.html`):** Describes the agency's history, mission statement, core principles, key statistics, meet the team cards with social links, and customer testimonials.
3. **Packages Page (`packages.html`):** Showcases hand-crafted tours using a modern card layout. Includes an interactive category filter (All, Adventure, Beach, Cultural, Luxury) and an accordion-style FAQs section.
4. **Gallery Page (`gallery.html`):** A responsive grid displaying 9 high-resolution travel destination images. Hover overlays display location and caption details, and clicking an image triggers a custom full-screen lightbox modal.
5. **Contact Page (`contact.html`):** Houses location details, office operating hours, contact coordinates, an interactive OpenStreetMap iframe embed, a custom Booking Request Form with field-specific client-side validation, and a custom success dialog modal.

---

## 3. Mandatory Features Implemented

### A. Modern & Aesthetic Frontend Design
- **Theme**: *Ocean Coast & Sands* color palette. Deep Navy (`hsl(215, 60%, 16%)`) for high contrast, Bright Teal (`hsl(174, 75%, 40%)`) as primary branding, and Coral Reef (`hsl(14, 88%, 60%)`) as an accent action color.
- **Glassmorphism**: Sticky navigation bar blur overlay (`backdrop-filter: blur(10px)`) that transforms opacity on scroll.
- **Typography**: Google Fonts loading `Montserrat` (clean, bold headings) and `Inter` (readable body text).
- **Icons**: Loaded via FontAwesome CDN for clean vector illustrations.
- **Animations**: Transition durations on all button states, card hover lift effects, image zoom on hover, and custom slide-in drawer menus.

### B. Responsive Design
- Fully responsive across desktop, tablet, and mobile screens.
- Utilizes modern CSS variables, CSS Flexbox (for navigation, headers, footers), and CSS Grid (for destination cards, team members, gallery grid).
- Hamburger drawer menu triggers on mobile screens (widths `< 768px`) using JavaScript toggle.
- Fluid typography and padding using media queries.

### C. Basic SEO Implementation (Checklist Met)
- **Unique Titles**: Every page has a custom title tailored to its content (e.g. `Tour Packages & Destinations | RoamWild`).
- **Meta Descriptions & Keywords**: Each page contains specific description and keyword meta tags to optimize indexation.
- **Heading Hierarchy**: Exactly one `<h1>` tag per page for main title, followed by hierarchical `<h2>` and `<h3>` tags for sub-sections.
- **Alt Text**: Every image includes descriptive alt attributes to assist screen readers and boost Google Image search ranking.
- **Friendly Filenames**: Simple, SEO-friendly page filenames matching the directory rules (`index.html`, `about.html`, `packages.html`, `gallery.html`, `contact.html`).

### D. JavaScript Features (At least one required, multiple built)
1. **Sticky Header Change**: Detects scroll position and applies a translucent background with shadow to the nav bar.
2. **Mobile Menu Drawer**: Toggles navigation links on mobile devices using hamburger transitions and locks body scroll when active.
3. **Interactive Package Filter**: Allows users to dynamically sort destination cards on the Packages page by category without page refreshes.
4. **Interactive Lightbox Modal**: Custom-built lightbox on the Gallery page. Supports clicking images to expand, navigating back/forth using arrow icons (or Left/Right keyboard arrows), and closing (via Close button, backdrop click, or ESC key).
5. **Form Validation & Confirmation Modal**: Validates the Booking form in real-time. Checks if full name is > 2 letters, verifies email format, validates phone digits (8-15 chars), ensures travel date is set in the future, and validates selections. On successful validation, prevents standard submit and displays confirmation details in a beautiful confirmation modal popup.
6. **Query Parameter Pre-Selection**: Links on the Home and Packages page pass destination variables (e.g. `?dest=kyoto`), which the Contact page parses on load to pre-select the correct dropdown tour package automatically.

---

## 4. How to Open and Review the Project Locally
No compilation or installation is necessary:
1. Clone or download this project folder to your local machine.
2. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Click navigation links to move between pages.

---

## 5. Deployment Instructions (GitHub & Netlify)

### Step 1: Upload to GitHub
1. Log in to your [GitHub Account](https://github.com).
2. Click **New** to create a new repository. Name it (e.g., `mantra-travel-website`) and make it **Public**. Leave "Add a README" unchecked (as you already have this README file).
3. Open your terminal/git bash in this project folder, and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of RoamWild Travel Website"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

### Step 2: Deploy to Netlify
Netlify offers automatic continuous deployment from GitHub:
1. Log in to [Netlify](https://www.netlify.com).
2. Click **Add new site** and select **Import an existing project**.
3. Choose **GitHub** as the provider and authorize Netlify.
4. Select your repository (e.g., `mantra-travel-website`).
5. In the build settings, leave the **Build Command** and **Publish Directory** blank (since this is a plain static HTML site, Netlify will serve the root folder directly).
6. Click **Deploy Site**.
7. Once the deployment finishes, Netlify will give you a live URL (e.g., `https://something-creative-12345.netlify.app`). You can change this site name in the Netlify site settings to something custom like `roamwild-travel.netlify.app`.
8. Copy this live link and paste it in the **Student Information** section above.

---

*This project is submitted in partial fulfillment of the requirements for the MANTRA 2026 Summer School.*
