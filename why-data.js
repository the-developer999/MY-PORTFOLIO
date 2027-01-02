/* =========================================================
   "Why Hire Me" pages content – Anirban Das portfolio
   Each page opens at: why.html?b=<slug>
   Edit the text here to change what each page says.
   ========================================================= */
const P = {
  riverview: { img: "images/sundarban-riverview.jpg", cat: "Live Client Site", title: "Sundarban Riverview", text: "Tourism website with tour packages, photo slider, FAQ and WhatsApp booking.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
  riverviewSeo: { img: "images/sundarban-riverview.jpg", cat: "SEO Optimised", title: "Sundarban Riverview", text: "Built with meta tags, social previews, canonical tags and JSON-LD structured data.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
  riverviewLive: { img: "images/sundarban-riverview.jpg", cat: "Live on Custom Domain", title: "Sundarban Riverview", text: "Deployed on its own domain with SSL and working enquiry forms.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
  darkTrails: { img: "images/sundarban-dark-trails.jpg", cat: "Tourism Website", title: "Sundarban Dark Trails", text: "A dark, cinematic travel site with immersive visuals.", link: "https://the-developer999.github.io/SUNDARBAN-DARK-TRAILS/", linkText: "Live Demo" },
  darkTrailsFast: { img: "images/sundarban-dark-trails.jpg", cat: "Fast Static Site", title: "Sundarban Dark Trails", text: "A lightweight static site that loads quickly on GitHub Pages.", link: "https://the-developer999.github.io/SUNDARBAN-DARK-TRAILS/", linkText: "Live Demo" },
  kashmir: { img: "images/kashmir-karishma.jpg", cat: "Travel Website", title: "Kashmir Karishma", text: "A travel website showcasing Kashmir destinations and tours.", link: "", linkText: "" },
  telegram: { img: "images/telegram-clone.jpg", cat: "UI Clone", title: "Telegram Clone", text: "A pixel-careful recreation of a popular chat app interface.", link: "https://the-developer999.github.io/TELEGRAMM-CLONE/", linkText: "Live Demo" },
  runner: { img: "images/temple-run.jpg", cat: "Runner Game", title: "Cyberpunk Escape Runner", text: "An endless runner with neon visuals and smooth, fast animation.", link: "https://the-developer999.github.io/TEMPLE-RUN-GAME/", linkText: "Play Now" },
  akash: { img: "images/php-app-akash.jpg", cat: "PHP Business App", title: "PHP Business App · Akash", text: "A custom PHP application built around a client's workflow.", link: "", linkText: "" },
  biswajit: { img: "images/php-app-biswajit.jpg", cat: "PHP Admin App", title: "PHP Admin App · Biswajit", text: "An admin dashboard for managing records with a secure login.", link: "", linkText: "" },
  student: { img: "images/student-app.jpg", cat: "Web App", title: "Student App", text: "A student management app for keeping records organised.", link: "", linkText: "" }
};

const WHY = [
  {
    slug: "responsive-design",
    icon: "fa-solid fa-mobile-screen-button",
    title: "Fully Responsive", accent: "Design",
    short: "Your site looks perfect on phones, tablets, laptops and big screens.",
    tagline: "One website that feels made for every screen.",
    intro: "Most of your visitors will find you on a phone. I design mobile-first, then scale up, so your website looks sharp and works smoothly on a small phone, a tablet, a laptop and a wide desktop monitor.",
    image: "images/why/responsive-design.jpg", workImage: "images/services/website-development-work.jpg",
    facts: [
      { icon: "fa-solid fa-mobile-screen", value: "Mobile-first", label: "Design approach" },
      { icon: "fa-solid fa-display", value: "Every screen", label: "Phone to 4K" },
      { icon: "fa-solid fa-hand-pointer", value: "Touch-friendly", label: "Buttons & menus" }
    ],
    overview: [
      "A site that breaks on mobile loses customers in seconds: text too small to read, buttons too close to tap, photos cut off. Visitors don't complain, they simply leave and contact someone else.",
      "I build layouts with flexible grids, fluid typography and images that resize cleanly. Menus turn into a simple mobile menu, buttons get thumb-sized and forms stay easy to fill in, so every visitor gets the same premium experience."
    ],
    points: ["Readable text on every screen", "Thumb-friendly buttons", "Simple mobile menu", "Photos that never stretch", "Forms easy to fill on phones", "Same brand look everywhere"],
    features: [
      { icon: "fa-solid fa-mobile-screen", title: "Mobile-First Layouts", text: "I design for the smallest screen first, then add space and detail for bigger ones." },
      { icon: "fa-solid fa-table-cells-large", title: "Flexible Grids", text: "CSS Grid and Flexbox layouts that rearrange cards and sections naturally." },
      { icon: "fa-solid fa-text-height", title: "Fluid Typography", text: "Headings and text scale smoothly so they're never too big or too tiny." },
      { icon: "fa-solid fa-image", title: "Responsive Images", text: "Photos are cropped and sized for each screen, keeping them sharp and light." },
      { icon: "fa-solid fa-bars", title: "Smart Navigation", text: "A clean hamburger menu on phones and a full menu on desktops." },
      { icon: "fa-solid fa-vial-circle-check", title: "Real Device Testing", text: "I check every page at phone, tablet and desktop sizes before launch." }
    ],
    compare: {
      without: ["Text you have to pinch-zoom to read", "Tiny buttons that are hard to tap", "Sideways scrolling and cut-off images", "Visitors leave before they enquire"],
      with: ["Clear, readable text on any phone", "Large, easy-to-tap buttons", "Layouts that fit every screen perfectly", "More visitors stay, call and book"]
    },
    checklist: ["Tested on small & large phones", "Tested on tablets (portrait & landscape)", "Tested on laptops & wide monitors", "No sideways scrolling anywhere", "Tap targets big enough for thumbs", "Images sharp on high-resolution screens", "Mobile menu opens and closes smoothly", "Forms usable with a phone keyboard"],
    projects: [P.riverview, P.darkTrails, P.kashmir],
    faqs: [
      { q: "Will my website really work on every phone?", a: "Yes. I build with flexible layouts that adapt to any width, and test at common phone, tablet and desktop sizes before launch." },
      { q: "Do I need a separate mobile website?", a: "No. One responsive website adapts to every device, so you only have one site to update." },
      { q: "Can you make my existing website responsive?", a: "Often yes. I review your current site and tell you whether it can be fixed or would be better rebuilt." }
    ]
  },
  {
    slug: "premium-design",
    icon: "fa-solid fa-gem",
    title: "Premium, Unique", accent: "Look",
    short: "A custom design that matches your brand and stands out from competitors.",
    tagline: "A design made for your brand, never a copy-paste template.",
    intro: "First impressions decide whether people trust you. I create a custom look around your brand colours, photos and personality, so your website feels premium and clearly different from your competitors.",
    image: "images/why/premium-design.jpg", workImage: "images/services/ui-ux-design-work.jpg",
    facts: [
      { icon: "fa-solid fa-pen-nib", value: "100% custom", label: "No templates" },
      { icon: "fa-solid fa-palette", value: "On-brand", label: "Colours & fonts" },
      { icon: "fa-solid fa-wand-magic-sparkles", value: "Modern", label: "Smooth animations" }
    ],
    overview: [
      "Visitors judge a website in a few seconds. A generic template makes your business look like everyone else, while a polished, unique design tells people you are serious and trustworthy.",
      "I start with your brand: logo, colours, the feeling you want to give. Then I design layouts, typography, icons and subtle animations that work together, so the whole site feels like one premium experience."
    ],
    points: ["Stands out from competitors", "Builds instant trust", "Matches your logo & colours", "Elegant typography", "Subtle, modern motion", "Consistent on every page"],
    features: [
      { icon: "fa-solid fa-swatchbook", title: "Brand Colour System", text: "A colour palette built around your logo, used consistently across the site." },
      { icon: "fa-solid fa-font", title: "Premium Typography", text: "Carefully paired fonts that are stylish and easy to read." },
      { icon: "fa-solid fa-object-group", title: "Custom Layouts", text: "Sections designed for your content, not forced into a template." },
      { icon: "fa-solid fa-icons", title: "Icons & Visual Details", text: "Matching icons, shapes and dividers that give the site character." },
      { icon: "fa-solid fa-wand-magic-sparkles", title: "Micro-Animations", text: "Smooth hover effects and scroll reveals that feel high-end, not distracting." },
      { icon: "fa-solid fa-camera", title: "Photo Presentation", text: "Your photos shown big and beautiful with galleries, sliders and lightboxes." }
    ],
    compare: {
      without: ["Looks like a hundred other websites", "Colours that don't match your brand", "Cluttered pages with no clear focus", "Visitors don't remember you"],
      with: ["A look that's unique to your business", "Every colour and font on-brand", "Clean layouts that guide the eye", "A site people remember and trust"]
    },
    checklist: ["Design based on your brand & goals", "Consistent colours, fonts and spacing", "Clear visual hierarchy on every page", "High-quality, well-cropped images", "Animations kept smooth and subtle", "Dark/light contrast checked for readability", "Design preview shared before coding", "Your feedback built into the final look"],
    projects: [P.darkTrails, P.telegram, P.riverview],
    faqs: [
      { q: "Do you use ready-made templates?", a: "No. Each design is made for your business. I may use proven layout patterns, but the look, colours and details are custom." },
      { q: "What if I don't have a logo or brand colours?", a: "I can suggest a colour palette and fonts that fit your business, and help you pick a style direction before building." },
      { q: "Will I see the design before you build it?", a: "Yes. I share the design direction first, and we refine it together before I start full development." }
    ]
  },
  {
    slug: "fast-speed",
    icon: "fa-solid fa-bolt",
    title: "Lightning-Fast", accent: "Speed",
    short: "Optimised images and clean code so pages load in seconds.",
    tagline: "Pages that open fast, so customers don't leave.",
    intro: "Every extra second of loading costs you visitors. I write clean, lightweight code and optimise every image, so your website opens quickly even on slower mobile connections.",
    image: "images/why/fast-speed.jpg", workImage: "images/services/seo-performance-hero.jpg",
    facts: [
      { icon: "fa-solid fa-gauge-high", value: "Optimised", label: "Page speed" },
      { icon: "fa-solid fa-feather", value: "Lightweight", label: "Clean code" },
      { icon: "fa-solid fa-signal", value: "Mobile data", label: "Loads well on 4G" }
    ],
    overview: [
      "People are impatient online. If your page shows a blank screen for too long, they hit the back button. Speed also matters to Google, which prefers fast websites in search results.",
      "Instead of heavy themes and dozens of plugins, I hand-write the code your site actually needs. Images are compressed and sized correctly, files are kept small and things that aren't needed right away load later."
    ],
    points: ["Lower bounce rate", "Better Google rankings", "Smooth scrolling", "Works on slow networks", "Less data for visitors", "Happier customers"],
    features: [
      { icon: "fa-solid fa-image", title: "Image Optimisation", text: "Photos compressed and served at the right size, often in modern formats like WebP." },
      { icon: "fa-solid fa-code", title: "Clean, Hand-Written Code", text: "No bloated page builders, just the HTML, CSS and JavaScript you need." },
      { icon: "fa-solid fa-hourglass-half", title: "Lazy Loading", text: "Images further down the page load only when the visitor scrolls to them." },
      { icon: "fa-solid fa-compress", title: "Minified Files", text: "CSS and JavaScript trimmed down so they download faster." },
      { icon: "fa-solid fa-font", title: "Efficient Fonts", text: "Only the font weights you use, loaded in a way that avoids blank text." },
      { icon: "fa-solid fa-chart-line", title: "Speed Testing", text: "I test pages with tools like Google PageSpeed Insights and fix what slows them down." }
    ],
    compare: {
      without: ["Blank screen while the page loads", "Huge photos that eat mobile data", "Visitors give up and go back", "Lower position on Google"],
      with: ["Content appears quickly", "Sharp images at a fraction of the size", "Visitors stay and explore", "A speed boost for your SEO"]
    },
    checklist: ["Every image compressed & resized", "Below-the-fold images lazy-loaded", "CSS & JavaScript minified", "No unused libraries or plugins", "Fonts loaded efficiently", "Tested with PageSpeed Insights", "Checked on a mobile connection", "Animations kept smooth (no jank)"],
    projects: [P.darkTrailsFast, P.runner, P.riverview],
    faqs: [
      { q: "How fast will my website be?", a: "It depends on your content and hosting, but I build every site to be lightweight and test it with Google PageSpeed Insights, fixing the main issues before launch." },
      { q: "Can you speed up my current website?", a: "Usually yes. I can audit your site, find what slows it down (often large images or heavy plugins) and fix it." },
      { q: "Does hosting affect speed?", a: "Yes. I can recommend reliable hosting and set it up so your fast code is served quickly." }
    ]
  },
  {
    slug: "seo-ready",
    icon: "fa-brands fa-google",
    title: "SEO-Ready", accent: "Setup",
    short: "Proper titles, meta tags and structure to help you rank on Google.",
    tagline: "Built from day one to be found on Google.",
    intro: "A beautiful website only helps if people can find it. I set up the technical SEO foundations on every page, so search engines understand your business and can show it to the right people.",
    image: "images/why/seo-ready.jpg", workImage: "images/services/seo-performance-work.jpg",
    facts: [
      { icon: "fa-solid fa-tags", value: "Meta tags", label: "Every page" },
      { icon: "fa-solid fa-sitemap", value: "Sitemap", label: "Google-ready" },
      { icon: "fa-solid fa-share-nodes", value: "Social previews", label: "WhatsApp & Facebook" }
    ],
    overview: [
      "Most customers start with a Google search. If your pages have missing titles, no descriptions or messy structure, Google struggles to understand them and shows your competitors instead.",
      "I give every page a clear title, description and heading structure, add structured data where it helps, create a sitemap and set up nice-looking previews for when your link is shared on WhatsApp or social media."
    ],
    points: ["Easier to find on Google", "Clear titles in search results", "Attractive link previews", "Better local visibility", "Clean, crawlable structure", "A strong base for growth"],
    features: [
      { icon: "fa-solid fa-heading", title: "Titles & Descriptions", text: "A unique, keyword-aware title and description for every page." },
      { icon: "fa-solid fa-list-ol", title: "Proper Heading Structure", text: "One clear H1 per page and logical H2/H3 sections Google can read." },
      { icon: "fa-solid fa-code", title: "Structured Data", text: "JSON-LD markup that helps Google understand your business, tours or FAQs." },
      { icon: "fa-solid fa-share-nodes", title: "Open Graph Previews", text: "Your link shows a proper image, title and description when shared." },
      { icon: "fa-solid fa-sitemap", title: "Sitemap & Robots", text: "A sitemap and robots file so search engines can crawl your pages." },
      { icon: "fa-solid fa-magnifying-glass", title: "Search Console Setup", text: "Help submitting your site to Google Search Console to start indexing." }
    ],
    compare: {
      without: ["Pages titled 'Home' or 'Untitled'", "No description in Google results", "Plain, ugly links when shared", "Google can't understand your pages"],
      with: ["Clear, descriptive page titles", "Helpful descriptions that earn clicks", "Rich previews on WhatsApp & social", "A structure search engines love"]
    },
    checklist: ["Unique title tag on every page", "Meta description on every page", "One H1 and logical headings", "Image alt text added", "Open Graph & Twitter card tags", "Canonical tags set", "Sitemap.xml & robots.txt", "Submitted to Google Search Console"],
    projects: [P.riverviewSeo, P.darkTrails, P.kashmir],
    faqs: [
      { q: "Will I be #1 on Google right away?", a: "No honest developer can promise that. Rankings take time and depend on competition and content. I build the strong technical foundation that gives your site the best chance." },
      { q: "Do you write content for SEO?", a: "I can help structure your content and suggest keywords and headings. For larger content plans, we can discuss it separately." },
      { q: "Can you help with Google Business Profile?", a: "I can link your website to it and make sure your business details are consistent, which helps local searches." }
    ]
  },
  {
    slug: "whatsapp-enquiry",
    icon: "fa-brands fa-whatsapp",
    title: "Enquiry & WhatsApp", accent: "Integration",
    short: "Contact forms and WhatsApp buttons so customers reach you instantly.",
    tagline: "Turn visitors into real enquiries with one tap.",
    intro: "Your website should bring you customers, not just views. I add clear call-to-action buttons, WhatsApp chat, click-to-call and smart enquiry forms so interested visitors can reach you in seconds.",
    image: "images/why/whatsapp-enquiry.jpg", workImage: "images/services/backend-php-apps-hero.jpg",
    facts: [
      { icon: "fa-brands fa-whatsapp", value: "One tap", label: "WhatsApp chat" },
      { icon: "fa-solid fa-phone", value: "Click-to-call", label: "On mobile" },
      { icon: "fa-solid fa-envelope-open-text", value: "Smart forms", label: "With validation" }
    ],
    overview: [
      "Many customers, especially in India, prefer to message on WhatsApp rather than fill a long form. If contacting you is hard, they move on to a competitor who is one tap away.",
      "I place WhatsApp and call buttons where people need them, and build enquiry or booking forms that ask only for what you need. Messages can arrive pre-filled with the package or service the customer was looking at."
    ],
    points: ["More enquiries & bookings", "Pre-filled WhatsApp messages", "Floating chat button", "Click-to-call on phones", "Short, simple forms", "Enquiries straight to you"],
    features: [
      { icon: "fa-brands fa-whatsapp", title: "WhatsApp Chat Button", text: "A floating button that opens WhatsApp with a ready-made message." },
      { icon: "fa-solid fa-phone-volume", title: "Click-to-Call", text: "Phone numbers that dial instantly when tapped on a mobile." },
      { icon: "fa-solid fa-file-pen", title: "Enquiry & Booking Forms", text: "Clean forms with dates, packages and guest counts, checked before sending." },
      { icon: "fa-solid fa-paper-plane", title: "Email Delivery", text: "Form messages sent to your inbox, or saved to a simple admin panel with PHP." },
      { icon: "fa-solid fa-bullseye", title: "Clear Call-to-Actions", text: "'Book Now' and 'Get a Quote' buttons placed where visitors decide." },
      { icon: "fa-solid fa-shield-halved", title: "Spam Protection", text: "Simple checks that keep fake form submissions out of your inbox." }
    ],
    compare: {
      without: ["Contact details hidden at the bottom", "Long forms people abandon", "No way to message instantly", "Interested visitors leave quietly"],
      with: ["Contact options on every page", "Short forms that get completed", "One-tap WhatsApp and call", "A steady flow of real enquiries"]
    },
    checklist: ["WhatsApp button with pre-filled text", "Click-to-call numbers on mobile", "Form fields validated before sending", "Thank-you message after submitting", "Form messages tested end to end", "Spam protection added", "Buttons visible on every key page", "Package/service passed into the enquiry"],
    projects: [P.riverview, P.akash, P.biswajit],
    faqs: [
      { q: "Will form messages come to my email?", a: "Yes. I can send them to your email, or for PHP projects save them to a private admin page where you can view and manage enquiries." },
      { q: "Can the WhatsApp message include the package name?", a: "Yes. The button can open WhatsApp with a message already written, including the package or service the visitor chose." },
      { q: "Can I get a booking system?", a: "Yes. I can build booking forms with dates and guest details, and a simple admin panel to track bookings." }
    ]
  },
  {
    slug: "secure-reliable",
    icon: "fa-solid fa-lock",
    title: "Secure &", accent: "Reliable",
    short: "Safe forms, secure backend and SSL setup for peace of mind.",
    tagline: "A website you and your customers can trust.",
    intro: "Security isn't optional. I set up HTTPS, protect your forms and write backend code with safe practices, so your site and your customers' details stay protected and your website stays online.",
    image: "images/why/secure-reliable.jpg", workImage: "images/services/hosting-deployment-hero.jpg",
    facts: [
      { icon: "fa-solid fa-lock", value: "HTTPS / SSL", label: "Padlock in browser" },
      { icon: "fa-solid fa-user-shield", value: "Safe forms", label: "Validated input" },
      { icon: "fa-solid fa-database", value: "Backups", label: "Peace of mind" }
    ],
    overview: [
      "A 'Not secure' warning in the browser scares customers away, and a hacked or broken website damages your reputation. Small businesses are often targeted because their sites are left unprotected.",
      "I install SSL so your site shows the padlock, validate and clean every form input, use prepared statements for databases, protect admin areas with passwords and help you keep backups of your site."
    ],
    points: ["No 'Not secure' warning", "Protected customer data", "Safe admin login", "Fewer chances of hacking", "Regular backups", "Stable, reliable hosting"],
    features: [
      { icon: "fa-solid fa-certificate", title: "SSL Certificate", text: "HTTPS set up so your site shows the trusted padlock in every browser." },
      { icon: "fa-solid fa-filter", title: "Input Validation", text: "Form data checked and cleaned on both the browser and the server." },
      { icon: "fa-solid fa-database", title: "Safe Database Queries", text: "Prepared statements in PHP to protect against SQL injection." },
      { icon: "fa-solid fa-key", title: "Protected Admin Areas", text: "Password-protected admin pages with hashed passwords." },
      { icon: "fa-solid fa-folder-closed", title: "Locked-Down Files", text: "Private data folders blocked from public access." },
      { icon: "fa-solid fa-cloud-arrow-down", title: "Backup Guidance", text: "A simple backup plan so your site can be restored if anything goes wrong." }
    ],
    compare: {
      without: ["'Not secure' warning in the browser", "Forms that accept anything", "Admin pages anyone can find", "No backup if something breaks"],
      with: ["Padlock and HTTPS everywhere", "Every input validated and cleaned", "Password-protected admin area", "Backups ready to restore"]
    },
    checklist: ["SSL installed & HTTPS forced", "Forms validated on browser & server", "Prepared statements for database", "Passwords hashed, never stored plainly", "Private folders blocked from the web", "Admin area behind a login", "Error messages don't leak details", "Backup plan explained to you"],
    projects: [P.riverviewLive, P.biswajit, P.student],
    faqs: [
      { q: "Is SSL included?", a: "Yes. I set up SSL on your hosting (many hosts offer free certificates) so your site runs on HTTPS." },
      { q: "Can you guarantee my site will never be hacked?", a: "No one can honestly guarantee that, but I follow safe coding practices and set up protections that make your site much harder to attack." },
      { q: "Do you keep my customers' data safe?", a: "I store only what's needed, protect it behind logins and use secure database practices. I'll explain where your data is kept." }
    ]
  },
  {
    slug: "free-revisions",
    icon: "fa-solid fa-rotate",
    title: "Free", accent: "Revisions",
    short: "We refine the design together until you're 100% happy with it.",
    tagline: "Your website, exactly the way you imagined it.",
    intro: "You shouldn't have to settle for 'almost right'. I share progress early, listen to your feedback and refine the design together, so the final website feels truly yours.",
    image: "images/why/free-revisions.jpg", workImage: "images/services/ui-ux-design-hero.jpg",
    facts: [
      { icon: "fa-solid fa-comments", value: "Your feedback", label: "At every stage" },
      { icon: "fa-solid fa-eye", value: "Live previews", label: "See progress early" },
      { icon: "fa-solid fa-face-smile", value: "Satisfaction", label: "Is the goal" }
    ],
    overview: [
      "Many people worry that once a developer starts, they'll be stuck with whatever is delivered. Changes become expensive, or the developer simply stops replying.",
      "I work the opposite way. You see the design direction before coding and live previews while I build. You tell me what to change, I update it, and we keep refining within the agreed project scope until you're happy."
    ],
    points: ["See progress early", "Honest, open communication", "Changes made quickly", "No surprise charges", "Your ideas respected", "A result you're proud of"],
    features: [
      { icon: "fa-solid fa-pen-ruler", title: "Design Preview First", text: "You approve the look and feel before full development begins." },
      { icon: "fa-solid fa-link", title: "Live Preview Link", text: "A private link to see your site taking shape on your own phone." },
      { icon: "fa-solid fa-list-check", title: "Organised Feedback", text: "Your change requests tracked in one list so nothing is forgotten." },
      { icon: "fa-solid fa-bolt", title: "Quick Turnaround", text: "Small changes usually done fast, so the project keeps moving." },
      { icon: "fa-solid fa-scale-balanced", title: "Clear Scope", text: "We agree what's included up front, so revisions stay free and fair." },
      { icon: "fa-solid fa-handshake", title: "Final Sign-Off", text: "The site goes live only when you say it's ready." }
    ],
    compare: {
      without: ["You see the site only at the end", "Every change costs extra", "Feedback gets ignored", "A result that's 'almost right'"],
      with: ["Previews at every stage", "Revisions included in the agreed scope", "Your feedback tracked and applied", "A website you're fully happy with"]
    },
    checklist: ["Project scope agreed in writing", "Design direction approved first", "Live preview link shared", "Feedback collected in one place", "Every requested change confirmed", "Final review on your own devices", "Your approval before launch", "Small tweaks after launch welcome"],
    projects: [P.riverview, P.akash, P.kashmir],
    faqs: [
      { q: "How many revisions do I get?", a: "Revisions within the agreed project scope are free. We refine until you're happy with the design and content we planned together." },
      { q: "What if I want a brand-new feature later?", a: "New features outside the original plan are quoted separately, and I'll always tell you the cost before starting." },
      { q: "How do I send feedback?", a: "However is easiest for you: WhatsApp, email, a call, or screenshots with notes." }
    ]
  },
  {
    slug: "post-launch-support",
    icon: "fa-solid fa-headset",
    title: "Support After", accent: "Launch",
    short: "Help with updates, fixes and new features after your site goes live.",
    tagline: "I don't disappear once your site is live.",
    intro: "Launch day is the beginning, not the end. After your website goes live, I'm here to fix issues, update content, add new features and keep everything running smoothly.",
    image: "images/why/post-launch-support.jpg", workImage: "images/services/hosting-deployment-work.jpg",
    facts: [
      { icon: "fa-brands fa-whatsapp", value: "Easy to reach", label: "WhatsApp & email" },
      { icon: "fa-solid fa-screwdriver-wrench", value: "Quick fixes", label: "When you need them" },
      { icon: "fa-solid fa-arrow-trend-up", value: "Grow later", label: "New features" }
    ],
    overview: [
      "Businesses change: new prices, new packages, new photos, a new season. Many developers hand over the site and become impossible to reach, leaving you stuck with outdated content.",
      "I stay available after launch. Send me a message when something needs changing, and I'll help with updates, fixes, new pages or features, and advice whenever you need it."
    ],
    points: ["Someone you can message", "Content & price updates", "Bug fixes", "New pages & features", "Hosting & domain help", "Long-term partnership"],
    features: [
      { icon: "fa-solid fa-bug", title: "Bug Fixes", text: "If something isn't working as it should, I'll find and fix it." },
      { icon: "fa-solid fa-pen-to-square", title: "Content Updates", text: "New prices, packages, photos or text updated for you." },
      { icon: "fa-solid fa-puzzle-piece", title: "New Features", text: "Add a gallery, booking form, new page or anything your business needs next." },
      { icon: "fa-solid fa-server", title: "Hosting & Domain Help", text: "Help with renewals, email setup, SSL and hosting questions." },
      { icon: "fa-solid fa-gauge", title: "Health Checks", text: "Checking speed, forms and links to make sure everything still works." },
      { icon: "fa-solid fa-lightbulb", title: "Advice & Ideas", text: "Suggestions to get more enquiries and improve your site over time." }
    ],
    compare: {
      without: ["Developer stops replying after payment", "Outdated prices and photos", "Broken forms nobody notices", "Paying someone new to learn your site"],
      with: ["A developer who knows your site", "Content kept fresh and accurate", "Problems spotted and fixed", "Your website grows with your business"]
    },
    checklist: ["Free support period after launch", "Quick replies on WhatsApp/email", "Content and price updates", "Fixes for any bugs found", "Help with domain & hosting", "Forms and links re-checked", "Advice on next improvements", "Ongoing maintenance available"],
    projects: [P.riverviewLive, P.biswajit, P.akash],
    faqs: [
      { q: "Is support included after launch?", a: "Yes. A support period after launch is included for fixes and small changes. After that, ongoing maintenance can be arranged." },
      { q: "How quickly do you respond?", a: "I aim to reply quickly, usually the same day. Urgent issues like a broken form get top priority." },
      { q: "Can you maintain a site someone else built?", a: "Often yes. I'll look at the code first and let you know what's possible." }
    ]
  },
  {
    slug: "complete-package",
    icon: "fa-solid fa-box-open",
    title: "The Complete", accent: "Package",
    short: "Everything from design to launch and support, handled in one place.",
    tagline: "Design, development, launch and support, all in one place.",
    intro: "You don't need to hire a designer, a developer and a hosting expert separately. Every project I take on includes everything needed to go from idea to a live, working website, and support after it.",
    image: "images/why/complete-package.jpg", workImage: "images/services/website-development-hero.jpg",
    facts: [
      { icon: "fa-solid fa-user-check", value: "One person", label: "One point of contact" },
      { icon: "fa-solid fa-layer-group", value: "End to end", label: "Idea to launch" },
      { icon: "fa-solid fa-code", value: "Your code", label: "Full handover" }
    ],
    overview: [
      "Juggling several freelancers wastes time and money: the designer blames the developer, the developer blames the host, and you're stuck in the middle.",
      "With me you get one reliable partner. I plan, design, build, connect your domain and hosting, set up SEO and contact options, hand over your source code and stay available after launch."
    ],
    points: ["One point of contact", "No hidden extras", "Faster delivery", "Consistent quality", "You own your code", "Support included"],
    features: [
      { icon: "fa-solid fa-pen-ruler", title: "Custom UI/UX Design", text: "A unique, user-friendly design made around your brand." },
      { icon: "fa-solid fa-layer-group", title: "Frontend + Backend", text: "The pages people see, plus forms, databases and admin panels behind them." },
      { icon: "fa-solid fa-mobile-screen-button", title: "Mobile-First Layout", text: "Perfect on phones, tablets and desktops." },
      { icon: "fa-solid fa-globe", title: "Domain, Hosting & SSL", text: "Help choosing, connecting and securing your web address." },
      { icon: "fa-brands fa-google", title: "Basic SEO & Indexing", text: "Titles, meta tags, sitemap and Google Search Console setup." },
      { icon: "fa-brands fa-whatsapp", title: "Contact Form & WhatsApp", text: "Easy ways for customers to reach you instantly." },
      { icon: "fa-solid fa-file-code", title: "Source Code Handover", text: "All files handed over to you, so you're never locked in." },
      { icon: "fa-solid fa-headset", title: "Post-Launch Support", text: "Help with updates and fixes after your site goes live." }
    ],
    compare: {
      without: ["Hiring 3 or 4 different freelancers", "Confusing, hidden extra costs", "Nobody responsible when things break", "Locked out of your own website"],
      with: ["One developer handles everything", "A clear quote up front", "One person accountable for quality", "Full ownership of your code"]
    },
    checklist: ["Free consultation & clear quote", "Custom design approved by you", "Frontend & backend development", "Testing on every device", "Domain, hosting & SSL setup", "SEO basics & Google indexing", "Source code & files handed over", "Support after launch"],
    projects: [P.riverview, P.akash, P.darkTrails],
    faqs: [
      { q: "Is hosting and domain cost included?", a: "Domain and hosting are paid to the provider in your name, so you own them. I help you choose them and set everything up." },
      { q: "Do I really get the source code?", a: "Yes. At the end of the project, all files are handed over to you." },
      { q: "How do I start?", a: "Send me a message through the contact form or WhatsApp. We'll have a free chat about your needs and I'll send you a clear quote." }
    ]
  }
];
