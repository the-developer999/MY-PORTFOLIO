/* =========================================================
   Service pages content – Anirban Das portfolio
   Each service opens at: service.html?s=<slug>
   Edit the text here to change what each page says.
   ========================================================= */
const SERVICES = [
    {
        slug: "website-development",
        icon: "fa-solid fa-laptop-code",
        title: "Website", accent: "Development",
        formName: "Website Development",
        tagline: "Modern, fast websites that turn visitors into customers.",
        intro: "Your website is often the first thing a customer sees. I design and build responsive business, tourism and portfolio websites that look premium, load fast and make it easy for people to call, enquire or book.",
        image: "images/services/website-development-hero.jpg", workImage: "images/services/website-development-work.jpg", imageUrl: "sundarbanriverview.com",
        facts: [
            { icon: "fa-solid fa-mobile-screen", label: "Every device", value: "Mobile-first" },
            { icon: "fa-solid fa-rotate", label: "Revisions", value: "Until you're happy" },
            { icon: "fa-solid fa-headset", label: "After launch", value: "Ongoing support" }
        ],
        overview: [
            "A good website is more than a pretty page. It has to explain what you offer in seconds, build trust with real photos and clear information, and guide every visitor toward one action: calling you, sending an enquiry or booking.",
            "I build every site by hand with clean HTML, CSS and JavaScript (or React when the project needs it), so there is no heavy theme slowing it down. You get a website that is fast, easy to update and built to grow with your business."
        ],
        whoFor: ["Tourism & travel businesses", "Hotels, resorts & homestays", "Shops & local businesses", "Clinics & healthcare services", "Personal brands & portfolios", "Startups launching a product"],
        features: [
            { icon: "fa-solid fa-pen-nib", title: "Custom Design", text: "A unique layout made for your brand, not a copy-paste template." },
            { icon: "fa-solid fa-mobile-screen-button", title: "Fully Responsive", text: "Looks and works perfectly on phones, tablets, laptops and big screens." },
            { icon: "fa-solid fa-bolt", title: "Fast Loading", text: "Optimised images and light code so pages open in a blink." },
            { icon: "fa-solid fa-calendar-check", title: "Booking & Enquiry Forms", text: "Forms that collect the details you need, with validation built in." },
            { icon: "fa-brands fa-whatsapp", title: "WhatsApp & Call Buttons", text: "One tap for customers to message or call you directly." },
            { icon: "fa-solid fa-images", title: "Galleries & Sliders", text: "Beautiful photo galleries, lightboxes and sliders that show off your work." },
            { icon: "fa-solid fa-wand-magic-sparkles", title: "Smooth Animations", text: "Subtle scroll effects and hover motion that make the site feel alive." },
            { icon: "fa-brands fa-google", title: "SEO Basics Included", text: "Titles, meta tags, headings and social previews set up from day one." }
        ],
        tech: [
            { icon: "devicon-html5-plain colored", name: "HTML5" }, { icon: "devicon-css3-plain colored", name: "CSS3" },
            { icon: "devicon-javascript-plain colored", name: "JavaScript" }, { icon: "devicon-react-original colored", name: "React" },
            { icon: "devicon-tailwindcss-original colored", name: "Tailwind" }, { icon: "devicon-php-plain colored", name: "PHP" }
        ],
        process: [
            { icon: "fa-solid fa-comments", title: "Discovery Call", text: "We talk about your business, customers, goals and the pages you need." },
            { icon: "fa-solid fa-sitemap", title: "Plan & Structure", text: "I map out every page and section so content flows naturally." },
            { icon: "fa-solid fa-pen-ruler", title: "Design", text: "You see the look and feel first and we refine it together." },
            { icon: "fa-solid fa-code", title: "Development", text: "I build the site, connect forms and WhatsApp and test on every device." },
            { icon: "fa-solid fa-rocket", title: "Launch", text: "Your site goes live on your domain, and I stay around for support." }
        ],
        deliverables: ["Fully responsive multi-page website", "Custom design matching your brand", "Contact / booking form", "WhatsApp & click-to-call buttons", "Image gallery or slider", "Basic on-page SEO setup", "Domain & hosting help", "Complete source code handover"],
        projects: [
            { img: "images/sundarban-riverview.jpg", cat: "Live Client Site", title: "Sundarban Riverview", text: "Tourism website with tour packages, photo slider, FAQ and WhatsApp booking.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
            { img: "images/sundarban-dark-trails.jpg", cat: "Tourism Website", title: "Sundarban Dark Trails", text: "A dark, cinematic travel site with immersive visuals.", link: "https://the-developer999.github.io/SUNDARBAN-DARK-TRAILS/", linkText: "Live Demo" },
            { img: "images/kashmir-karishma.jpg", cat: "Travel Website", title: "Kashmir Karishma", text: "A travel website showcasing Kashmir destinations and tours.", link: "", linkText: "" }
        ],
        faqs: [
            { q: "How long does a website take?", a: "A simple business website usually takes about 1 to 2 weeks. Larger sites with many pages, bookings or custom features take longer. I'll give you a clear timeline before we start." },
            { q: "Will my website work on mobile phones?", a: "Yes. Every site I build is mobile-first, so it looks and works great on phones, tablets and desktops." },
            { q: "Can I update the content myself later?", a: "Yes. I keep the code clean and well organised, and I can show you how to change text and images. I can also handle updates for you." },
            { q: "Do you help with domain and hosting?", a: "Yes. I help you choose and connect a domain, set up hosting and SSL, and put the site live." },
            { q: "What do I need to provide?", a: "Your logo, photos, business details and any text you already have. If you don't have content ready, I can help you write and structure it." }
        ]
    },
    {
        slug: "backend-php-apps",
        icon: "fa-solid fa-server",
        title: "Backend &", accent: "PHP Apps",
        formName: "Backend & PHP App",
        tagline: "Custom web apps that run your business behind the scenes.",
        intro: "From booking systems to admin dashboards, I build secure PHP and MySQL web applications with logins, forms and databases, designed around the way you actually work.",
        image: "images/services/backend-php-apps-hero.jpg", workImage: "images/services/backend-php-apps-work.jpg", imageUrl: "admin.yourbusiness.com",
        facts: [
            { icon: "fa-solid fa-lock", label: "Security", value: "Secure logins" },
            { icon: "fa-solid fa-database", label: "Data", value: "MySQL powered" },
            { icon: "fa-solid fa-gauge-high", label: "Control", value: "Admin panel" }
        ],
        overview: [
            "Spreadsheets, paper registers and endless WhatsApp messages get messy as a business grows. A custom web app puts all your bookings, customers, students or orders in one place, so you can search, update and track everything from any browser.",
            "I build the full backend: the database, the logic, the secure login and the admin screens. Everything is made for your exact workflow, so you only get the features you need, with nothing confusing in the way."
        ],
        whoFor: ["Businesses managing bookings or orders", "Schools, coaching centres & institutes", "Agencies handling client records", "Shops tracking stock & sales", "Teams replacing spreadsheets", "Anyone needing a private admin area"],
        features: [
            { icon: "fa-solid fa-user-lock", title: "Secure Login System", text: "Password-protected access with hashed passwords and safe sessions." },
            { icon: "fa-solid fa-table-columns", title: "Admin Dashboard", text: "A clear control panel to view, search, edit and manage all your data." },
            { icon: "fa-solid fa-database", title: "MySQL Database", text: "Well-structured tables that keep your records organised and fast to search." },
            { icon: "fa-solid fa-list-check", title: "CRUD Operations", text: "Add, view, update and delete records with simple, friendly forms." },
            { icon: "fa-solid fa-magnifying-glass", title: "Search & Filters", text: "Find any booking, customer or entry in seconds." },
            { icon: "fa-solid fa-envelope-open-text", title: "Form Handling", text: "Website forms that save straight into your database and notify you." },
            { icon: "fa-solid fa-shield-halved", title: "Safe From Attacks", text: "Protection against SQL injection, XSS and spam submissions." },
            { icon: "fa-solid fa-file-export", title: "Reports & Exports", text: "Status tracking and data you can export when you need it." }
        ],
        tech: [
            { icon: "devicon-php-plain colored", name: "PHP" }, { icon: "devicon-mysql-plain colored", name: "MySQL" },
            { icon: "devicon-nodejs-plain colored", name: "Node.js" }, { icon: "devicon-javascript-plain colored", name: "JavaScript" },
            { icon: "devicon-java-plain colored", name: "Java" }, { icon: "devicon-git-plain colored", name: "Git" }
        ],
        process: [
            { icon: "fa-solid fa-clipboard-list", title: "Understand the Workflow", text: "I learn how you work today and what slows you down." },
            { icon: "fa-solid fa-diagram-project", title: "Database Design", text: "I plan the tables and relationships that hold your data." },
            { icon: "fa-solid fa-pen-ruler", title: "Screens & Flow", text: "We agree on the dashboard, forms and pages you'll use." },
            { icon: "fa-solid fa-code", title: "Build & Secure", text: "I write the backend logic, logins and security, then test everything." },
            { icon: "fa-solid fa-rocket", title: "Deploy & Train", text: "The app goes live on your server and I show you how to use it." }
        ],
        deliverables: ["Custom PHP & MySQL web application", "Secure admin login", "Dashboard with search & filters", "Database setup & structure", "Forms connected to the database", "Security against common attacks", "Deployment on your hosting", "Full source code & walkthrough"],
        projects: [
            { img: "images/php-app-biswajit.jpg", cat: "PHP Admin App", title: "PHP Admin App · Biswajit", text: "An admin dashboard for managing records with a secure login.", link: "", linkText: "" },
            { img: "images/php-app-akash.jpg", cat: "PHP Business App", title: "PHP Business App · Akash", text: "A custom PHP application built around a client's workflow.", link: "", linkText: "" },
            { img: "images/student-app.jpg", cat: "Web App", title: "Student App", text: "A student management app for keeping records organised.", link: "", linkText: "" }
        ],
        faqs: [
            { q: "What kind of apps can you build?", a: "Booking systems, admin panels, student or customer management, enquiry trackers, inventory tools and other custom business apps that run in the browser." },
            { q: "Is my data safe?", a: "Yes. I use hashed passwords, prepared database queries and input checks to protect against common attacks like SQL injection and XSS." },
            { q: "Can it work with my existing website?", a: "Yes. I can connect your current website's forms to a new backend, or add an admin area to your existing site." },
            { q: "Will it run on normal shared hosting?", a: "Most PHP and MySQL apps run perfectly on standard shared hosting such as Hostinger or cPanel hosting, which keeps your costs low." },
            { q: "Can you add features later?", a: "Of course. I build apps in a clean, modular way, so new features can be added as your business grows." }
        ]
    },
    {
        slug: "ui-ux-design",
        icon: "fa-solid fa-pen-ruler",
        title: "UI / UX", accent: "Design",
        formName: "UI / UX Design",
        tagline: "Beautiful interfaces that feel effortless to use.",
        intro: "Good design builds trust in seconds. I create clean, modern interfaces with smooth animations and a simple user journey, from the first click all the way to booking or buying.",
        image: "images/services/ui-ux-design-hero.jpg", workImage: "images/services/ui-ux-design-work.jpg", imageUrl: "design.preview",
        facts: [
            { icon: "fa-solid fa-palette", label: "Style", value: "Modern & unique" },
            { icon: "fa-solid fa-route", label: "Journey", value: "Easy to use" },
            { icon: "fa-solid fa-wand-magic-sparkles", label: "Motion", value: "Smooth animations" }
        ],
        overview: [
            "People decide in a few seconds whether a website feels trustworthy. Design is how you win those seconds: the colours, fonts, spacing and images all tell visitors whether you are professional and worth their time.",
            "UX is about making the next step obvious. I plan where every button, headline and form goes so visitors never feel lost, then add polished details like hover effects, scroll animations and dark mode that make your brand feel premium."
        ],
        whoFor: ["Businesses redesigning an old site", "Startups needing a fresh brand look", "Apps that feel confusing to users", "Landing pages that need more sign-ups", "Developers needing a designer's eye", "Anyone wanting a premium feel"],
        features: [
            { icon: "fa-solid fa-swatchbook", title: "Visual Identity", text: "Colour palette, fonts and style that match your brand personality." },
            { icon: "fa-solid fa-table-cells-large", title: "Layout & Wireframes", text: "Clear page structure planned before a single pixel is styled." },
            { icon: "fa-solid fa-route", title: "User Journey", text: "Simple paths that guide visitors to call, enquire or buy." },
            { icon: "fa-solid fa-hand-pointer", title: "Micro-interactions", text: "Hover effects, button feedback and transitions that feel delightful." },
            { icon: "fa-solid fa-moon", title: "Dark & Light Themes", text: "A theme toggle that keeps your site comfortable to view anywhere." },
            { icon: "fa-solid fa-universal-access", title: "Accessible Design", text: "Readable text, good contrast and layouts that work for everyone." },
            { icon: "fa-solid fa-layer-group", title: "Glassmorphism & Modern UI", text: "Trendy effects like glass cards, gradients and 3D tilt, used with taste." },
            { icon: "fa-solid fa-mobile-screen-button", title: "Mobile-First Thinking", text: "Every screen is designed for thumbs first, then scaled up." }
        ],
        tech: [
            { icon: "devicon-figma-plain colored", name: "Figma" }, { icon: "devicon-css3-plain colored", name: "CSS3" },
            { icon: "devicon-tailwindcss-original colored", name: "Tailwind" }, { icon: "devicon-javascript-plain colored", name: "JavaScript" },
            { icon: "devicon-react-original colored", name: "React" }, { icon: "devicon-html5-plain colored", name: "HTML5" }
        ],
        process: [
            { icon: "fa-solid fa-lightbulb", title: "Research", text: "I study your brand, audience and competitors to find what works." },
            { icon: "fa-solid fa-table-cells-large", title: "Wireframes", text: "A simple layout of every page so we agree on structure first." },
            { icon: "fa-solid fa-palette", title: "Visual Design", text: "Colours, fonts, images and components come together." },
            { icon: "fa-solid fa-wand-magic-sparkles", title: "Interactions", text: "I add animations and hover states that bring it to life." },
            { icon: "fa-solid fa-check-double", title: "Refine & Handover", text: "We polish details together until it feels just right." }
        ],
        deliverables: ["Custom visual style for your brand", "Page layouts & wireframes", "Desktop, tablet & mobile designs", "Interactive animations & hover effects", "Dark / light theme option", "Reusable buttons, cards & components", "Design built into working code", "Free revisions until you're happy"],
        projects: [
            { img: "images/telegram-clone.jpg", cat: "UI Clone", title: "Telegram Clone", text: "A pixel-careful recreation of a popular chat app interface.", link: "https://the-developer999.github.io/TELEGRAMM-CLONE/", linkText: "Live Demo" },
            { img: "images/hacker-wallpaper.jpg", cat: "Animated UI", title: "Devilish Hacker Wallpaper", text: "An animated live wallpaper with a dark hacker theme.", link: "https://the-developer999.github.io/HACKER--WALLPAPER/", linkText: "Live Demo" },
            { img: "images/sundarban-dark-trails.jpg", cat: "Web Design", title: "Sundarban Dark Trails", text: "Moody, cinematic visuals designed to sell an experience.", link: "https://the-developer999.github.io/SUNDARBAN-DARK-TRAILS/", linkText: "Live Demo" }
        ],
        faqs: [
            { q: "Do you only design, or also build?", a: "Both. I design the interface and then turn it into a working website or app, so nothing gets lost between design and code." },
            { q: "Can you redesign my existing website?", a: "Yes. I can keep your content and give your site a fresh, modern look with a better user journey." },
            { q: "How many revisions do I get?", a: "We refine the design together until you're happy with it. I'd rather get it right than rush it." },
            { q: "Will the design match my brand?", a: "Yes. I use your logo, colours and style as the starting point, or help you create them if you don't have them yet." },
            { q: "Do animations slow down the site?", a: "Not when they're done right. I use lightweight CSS and JavaScript animations that keep the site fast." }
        ]
    },
    {
        slug: "browser-games",
        icon: "fa-solid fa-gamepad",
        title: "Browser", accent: "Games",
        formName: "Browser Game",
        tagline: "Fun, interactive games that run instantly in any browser.",
        intro: "I build HTML5 and JavaScript games and interactive experiences that play right in the browser, with no download or install. They're great for fun, for marketing campaigns, or to make your website unforgettable.",
        image: "images/services/browser-games-hero.jpg", workImage: "images/services/browser-games-work.jpg", imageUrl: "play.cyberpunk-escape",
        facts: [
            { icon: "fa-solid fa-bolt", label: "Play", value: "No install" },
            { icon: "fa-solid fa-mobile-screen", label: "Controls", value: "Keyboard & touch" },
            { icon: "fa-solid fa-trophy", label: "Fun", value: "Scores & levels" }
        ],
        overview: [
            "Games keep people engaged longer than any other kind of content. A small branded game can make a campaign go viral, keep students learning or simply give visitors a reason to come back.",
            "I build games with JavaScript and the HTML5 Canvas, with smooth animation, collision detection, sound effects, score tracking and controls that work on both keyboards and touch screens. They load fast and run on almost any device."
        ],
        whoFor: ["Brands running fun marketing campaigns", "Educators making learning games", "Events & promotions", "Websites wanting an interactive extra", "Indie game ideas & prototypes", "Anyone who loves games"],
        features: [
            { icon: "fa-solid fa-gamepad", title: "Smooth Gameplay", text: "Fast, responsive game loops that run at a smooth frame rate." },
            { icon: "fa-solid fa-hand-pointer", title: "Keyboard & Touch Controls", text: "Play on a laptop with keys or on a phone with taps and swipes." },
            { icon: "fa-solid fa-ranking-star", title: "Scores & High Scores", text: "Score tracking and saved best scores to keep players hooked." },
            { icon: "fa-solid fa-layer-group", title: "Levels & Difficulty", text: "Gameplay that gets harder as players improve." },
            { icon: "fa-solid fa-volume-high", title: "Sound & Effects", text: "Music, sound effects and particle effects for a richer feel." },
            { icon: "fa-solid fa-burst", title: "Collision & Physics", text: "Accurate hit detection, jumping, gravity and movement." },
            { icon: "fa-solid fa-palette", title: "Custom Art Style", text: "Neon, cyberpunk, cartoon or your brand's own look." },
            { icon: "fa-solid fa-share-nodes", title: "Easy to Share", text: "One link to play, easy to embed on any website." }
        ],
        tech: [
            { icon: "devicon-javascript-plain colored", name: "JavaScript" }, { icon: "devicon-html5-plain colored", name: "HTML5 Canvas" },
            { icon: "devicon-css3-plain colored", name: "CSS3" }, { icon: "devicon-typescript-plain colored", name: "TypeScript" },
            { icon: "devicon-git-plain colored", name: "Git" }, { icon: "devicon-vscode-plain colored", name: "VS Code" }
        ],
        process: [
            { icon: "fa-solid fa-lightbulb", title: "Game Idea", text: "We shape the concept, rules, goal and target players." },
            { icon: "fa-solid fa-palette", title: "Art & Style", text: "I choose the visual theme, characters and effects." },
            { icon: "fa-solid fa-code", title: "Core Mechanics", text: "I build movement, controls, collisions and scoring." },
            { icon: "fa-solid fa-flask", title: "Playtest & Tune", text: "We play, find what's fun and balance the difficulty." },
            { icon: "fa-solid fa-rocket", title: "Launch", text: "The game goes online with a shareable link." }
        ],
        deliverables: ["Complete playable browser game", "Keyboard & touch controls", "Score & high-score system", "Sound effects & animations", "Start, pause & game-over screens", "Mobile-friendly layout", "Online hosting with a shareable link", "Full source code"],
        projects: [
            { img: "images/temple-run.jpg", cat: "Runner Game", title: "Cyberpunk Escape Runner", text: "An endless runner with neon visuals and increasing speed.", link: "https://the-developer999.github.io/TEMPLE-RUN-GAME/", linkText: "Play Now" },
            { img: "images/hunting-demons.jpg", cat: "Action Game", title: "Neon Drifter · Hunting Demons", text: "A fast neon action game where you hunt down demons.", link: "https://the-developer999.github.io/HUNTING-DEMON-S-/", linkText: "Play Now" },
            { img: "images/hacker-wallpaper.jpg", cat: "Interactive", title: "Devilish Hacker Wallpaper", text: "An animated interactive scene built with JavaScript.", link: "https://the-developer999.github.io/HACKER--WALLPAPER/", linkText: "Live Demo" }
        ],
        faqs: [
            { q: "Do players need to download anything?", a: "No. The games run directly in the browser. Players just open a link and start playing." },
            { q: "Will the game work on phones?", a: "Yes. I add touch controls and responsive layouts so the game works on phones and tablets too." },
            { q: "Can the game use my brand?", a: "Yes. I can use your logo, colours, characters and messages to make a branded game for campaigns or events." },
            { q: "Can you add a leaderboard?", a: "Yes. Local high scores are built in, and an online leaderboard can be added with a small backend." },
            { q: "How long does a game take?", a: "A simple arcade-style game usually takes 1 to 2 weeks. Bigger games with many levels take longer. I'll give you a clear timeline first." }
        ]
    },
    {
        slug: "seo-performance",
        icon: "fa-solid fa-magnifying-glass-chart",
        title: "SEO &", accent: "Performance",
        formName: "SEO & Performance",
        tagline: "Rank higher on Google and load in a blink.",
        intro: "A beautiful website doesn't help if nobody finds it, or if it loads too slowly. I optimise your site's speed, structure and meta tags so it ranks better on Google and feels instant for every visitor.",
        image: "images/services/seo-performance-hero.jpg", workImage: "images/services/seo-performance-work.jpg", imageUrl: "google.com/search",
        facts: [
            { icon: "fa-brands fa-google", label: "Search", value: "Google-ready" },
            { icon: "fa-solid fa-gauge-high", label: "Speed", value: "Faster pages" },
            { icon: "fa-solid fa-share-nodes", label: "Social", value: "Rich previews" }
        ],
        overview: [
            "Most people never scroll past the first page of Google, and many leave a site that takes more than a few seconds to load. Better SEO and speed mean more visitors, more trust and more enquiries, without paying for ads.",
            "I fix the technical side that search engines care about: page titles, descriptions, headings, image sizes, structured data, sitemaps and loading speed. I also set up Google Search Console so you can see how people find you."
        ],
        whoFor: ["Websites not showing on Google", "Slow sites losing visitors", "Local businesses wanting local search", "Tourism & hotel sites", "New websites needing indexing", "Sites shared often on WhatsApp & social media"],
        features: [
            { icon: "fa-solid fa-heading", title: "On-Page SEO", text: "Optimised titles, meta descriptions and heading structure for every page." },
            { icon: "fa-solid fa-key", title: "Keyword Targeting", text: "Content shaped around what your customers actually search for." },
            { icon: "fa-solid fa-gauge-high", title: "Speed Optimisation", text: "Compressed images, lazy loading and lighter code for faster pages." },
            { icon: "fa-solid fa-code", title: "Structured Data", text: "JSON-LD schema so Google understands your business, tours or products." },
            { icon: "fa-solid fa-share-nodes", title: "Social Previews", text: "Open Graph and Twitter cards so links look great when shared." },
            { icon: "fa-solid fa-sitemap", title: "Sitemap & Robots", text: "Proper sitemap.xml and robots.txt so Google can crawl every page." },
            { icon: "fa-brands fa-google", title: "Search Console Setup", text: "Get your site indexed and track clicks and searches." },
            { icon: "fa-solid fa-location-dot", title: "Local SEO", text: "Google Business Profile tips and local keywords to win nearby customers." }
        ],
        tech: [
            { icon: "fa-brands fa-google", name: "Search Console" }, { icon: "fa-solid fa-chart-line", name: "Google Analytics" },
            { icon: "fa-solid fa-gauge", name: "Lighthouse" }, { icon: "devicon-html5-plain colored", name: "Semantic HTML" },
            { icon: "devicon-javascript-plain colored", name: "JavaScript" }, { icon: "fa-solid fa-image", name: "WebP Images" }
        ],
        process: [
            { icon: "fa-solid fa-stethoscope", title: "Site Audit", text: "I check speed, SEO and errors to find what's holding you back." },
            { icon: "fa-solid fa-key", title: "Keyword Plan", text: "We pick the searches you want to be found for." },
            { icon: "fa-solid fa-screwdriver-wrench", title: "Fix & Optimise", text: "I improve tags, content structure, images and code." },
            { icon: "fa-brands fa-google", title: "Index & Submit", text: "Sitemap submitted and pages requested in Google Search Console." },
            { icon: "fa-solid fa-chart-line", title: "Track Results", text: "We watch rankings and traffic and keep improving." }
        ],
        deliverables: ["Full SEO & speed audit", "Optimised titles & meta descriptions", "Clean heading structure", "Compressed & lazy-loaded images", "Structured data (schema)", "Open Graph social previews", "Sitemap.xml & robots.txt", "Google Search Console setup"],
        projects: [
            { img: "images/sundarban-riverview.jpg", cat: "SEO Optimised", title: "Sundarban Riverview", text: "Built with meta tags, social previews, canonical tags and JSON-LD structured data.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
            { img: "images/sundarban-dark-trails.jpg", cat: "Fast Static Site", title: "Sundarban Dark Trails", text: "A lightweight static site that loads quickly on GitHub Pages.", link: "https://the-developer999.github.io/SUNDARBAN-DARK-TRAILS/", linkText: "Live Demo" }
        ],
        faqs: [
            { q: "How soon will I see results on Google?", a: "Technical fixes take effect quickly, but rankings usually improve over a few weeks to a few months, depending on competition. SEO is a long-term investment." },
            { q: "Can you guarantee the #1 position?", a: "No honest developer can guarantee a ranking, because Google decides. What I guarantee is a site that follows SEO best practices and gives you the best possible chance." },
            { q: "Can you speed up my existing website?", a: "Yes. I can audit your current site and fix slow images, heavy scripts and other issues that make it load slowly." },
            { q: "What is structured data?", a: "It's hidden code that tells Google exactly what your page is about, like your business, tours or reviews. It can help you appear with rich results in search." },
            { q: "Do I need to keep paying for SEO?", a: "Not necessarily. The setup is a one-time job. Ongoing content updates and monitoring are optional and help you keep growing." }
        ]
    },
    {
        slug: "hosting-deployment",
        icon: "fa-solid fa-cloud-arrow-up",
        title: "Hosting &", accent: "Deployment",
        formName: "Hosting & Deployment",
        tagline: "From domain to live website, handled for you.",
        intro: "Getting a website online can be confusing: domains, DNS, hosting, SSL, email. I take care of all of it, put your site live, and keep it updated and running smoothly after launch.",
        image: "images/services/hosting-deployment-hero.jpg", workImage: "images/services/hosting-deployment-work.jpg", imageUrl: "yourdomain.com",
        facts: [
            { icon: "fa-solid fa-globe", label: "Domain", value: "Setup & DNS" },
            { icon: "fa-solid fa-lock", label: "Security", value: "Free SSL (https)" },
            { icon: "fa-solid fa-screwdriver-wrench", label: "Care", value: "Maintenance" }
        ],
        overview: [
            "Many people get a website built and then get stuck at the last step: actually putting it online. Choosing a domain, connecting DNS, picking hosting, setting up SSL and uploading files can feel technical and risky.",
            "I handle the whole launch for you, on hosting that suits your budget, from GitHub Pages and Netlify for static sites to Hostinger or cPanel for PHP and MySQL apps. After launch I can keep your site updated, backed up and secure."
        ],
        whoFor: ["New websites ready to go live", "Sites moving to a new host", "Businesses with a domain but no site", "PHP apps needing a server", "Owners who want ongoing care", "Anyone stuck on DNS or SSL"],
        features: [
            { icon: "fa-solid fa-globe", title: "Domain Setup", text: "Help choosing a domain and connecting it with the right DNS records." },
            { icon: "fa-solid fa-server", title: "Hosting Setup", text: "The right hosting for your site: static, shared or cPanel." },
            { icon: "fa-solid fa-lock", title: "SSL Certificate", text: "Secure https padlock so browsers and visitors trust your site." },
            { icon: "fa-solid fa-database", title: "Database Deployment", text: "MySQL databases created, imported and connected safely." },
            { icon: "fa-solid fa-envelope", title: "Business Email Help", text: "Guidance setting up email addresses on your own domain." },
            { icon: "fa-solid fa-cloud-arrow-up", title: "Backups", text: "Copies of your files and data so nothing is ever lost." },
            { icon: "fa-solid fa-rotate", title: "Updates & Changes", text: "New photos, prices, packages or pages whenever you need them." },
            { icon: "fa-solid fa-shield-halved", title: "Monitoring & Fixes", text: "Quick help if something breaks or the site goes down." }
        ],
        tech: [
            { icon: "devicon-github-original", name: "GitHub Pages" }, { icon: "devicon-netlify-plain colored", name: "Netlify" },
            { icon: "fa-solid fa-server", name: "Hostinger / cPanel" }, { icon: "devicon-git-plain colored", name: "Git" },
            { icon: "devicon-mysql-plain colored", name: "MySQL" }, { icon: "fa-brands fa-cloudflare", name: "Cloudflare" }
        ],
        process: [
            { icon: "fa-solid fa-comments", title: "Choose the Setup", text: "We pick a domain and hosting that fit your site and budget." },
            { icon: "fa-solid fa-globe", title: "Connect Domain", text: "I set up DNS so your domain points to your site." },
            { icon: "fa-solid fa-upload", title: "Upload & Configure", text: "Files, database and settings go live on the server." },
            { icon: "fa-solid fa-lock", title: "Secure & Test", text: "SSL enabled, forms tested and every page checked." },
            { icon: "fa-solid fa-headset", title: "Ongoing Care", text: "Updates, backups and support whenever you need them." }
        ],
        deliverables: ["Domain connected with DNS", "Hosting account set up", "SSL / https enabled", "Website & database uploaded", "Forms & links tested live", "Google indexing request", "Backup of your site", "Post-launch support"],
        projects: [
            { img: "images/sundarban-riverview.jpg", cat: "Live on Custom Domain", title: "Sundarban Riverview", text: "Deployed live on its own domain with SSL and working enquiry forms.", link: "https://sundarbanriverview.com", linkText: "Visit Website" },
            { img: "images/telegram-clone.jpg", cat: "GitHub Pages", title: "Telegram Clone", text: "Deployed and hosted on GitHub Pages.", link: "https://the-developer999.github.io/TELEGRAMM-CLONE/", linkText: "Live Demo" },
            { img: "images/temple-run.jpg", cat: "GitHub Pages", title: "Cyberpunk Escape Runner", text: "A browser game live on GitHub Pages for anyone to play.", link: "https://the-developer999.github.io/TEMPLE-RUN-GAME/", linkText: "Play Now" }
        ],
        faqs: [
            { q: "Who will own the domain and hosting?", a: "You do. Everything is registered in your name, so you stay in full control of your website." },
            { q: "Which hosting do you recommend?", a: "It depends on the site. Static sites can run free on GitHub Pages or Netlify. PHP and MySQL sites run well on affordable shared hosting such as Hostinger." },
            { q: "Can you move my site from another host?", a: "Yes. I can migrate your files, database and domain with as little downtime as possible." },
            { q: "What is SSL and do I need it?", a: "SSL gives your site the https padlock. Browsers warn visitors about sites without it, and Google prefers secure sites, so yes, every site needs it." },
            { q: "Do you offer maintenance after launch?", a: "Yes. I can handle updates, backups, small changes and fixes after your site is live, so you can focus on your business." }
        ]
    }
];
