/* =================================================================
   GenZ Solutions — script.js
   Handles: preloader, theme, scroll UI, counters, typing effect,
   data rendering (projects, tech, gallery, etc.), search + load more,
   lightbox, enquiry form, ripple & FAQ.
   ================================================================= */
(function () {
  "use strict";

  /* Respect users who prefer reduced motion */
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Small DOM helpers */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ============================================================ */
  /* DATA                                                         */
  /* ============================================================ */

  // 100 CRUD project ideas: [name, Font Awesome icon, one-line description]
  const PROJECTS = [
    ["Hospital Management System", "fa-hospital", "Manage patients, doctors, appointments and billing in one place."],
    ["Library Management System", "fa-book", "Track books, members, issues and returns with ease."],
    ["Student Management System", "fa-user-graduate", "Maintain student records, grades and enrollment data."],
    ["Employee Management System", "fa-users", "Organize employee profiles, roles and departments."],
    ["Inventory Management System", "fa-boxes-stacked", "Monitor stock levels, suppliers and orders in real time."],
    ["Hotel Management System", "fa-hotel", "Handle room bookings, guests and check-ins smoothly."],
    ["Restaurant Management System", "fa-utensils", "Manage menus, orders, tables and billing."],
    ["Gym Management System", "fa-dumbbell", "Track members, plans, trainers and attendance."],
    ["Pharmacy Management System", "fa-prescription-bottle-medical", "Manage medicines, stock, sales and expiry alerts."],
    ["Blood Bank Management System", "fa-droplet", "Coordinate donors, blood stock and requests."],
    ["Clinic Management System", "fa-stethoscope", "Streamline patient visits, prescriptions and records."],
    ["School Management System", "fa-school", "Run classes, students, teachers and timetables."],
    ["College Management System", "fa-building-columns", "Manage departments, courses, students and staff."],
    ["University Portal", "fa-graduation-cap", "A unified portal for courses, results and admissions."],
    ["Online Examination System", "fa-file-pen", "Conduct timed online tests with auto-grading."],
    ["Attendance Management System", "fa-clipboard-user", "Record and report daily attendance digitally."],
    ["Leave Management System", "fa-calendar-xmark", "Apply, approve and track leaves effortlessly."],
    ["Payroll Management System", "fa-money-check-dollar", "Automate salaries, deductions and payslips."],
    ["HR Management System", "fa-people-group", "Centralize HR operations from hiring to exit."],
    ["Recruitment Portal", "fa-user-plus", "Post jobs, screen candidates and schedule interviews."],
    ["Customer Relationship Management", "fa-handshake", "Track leads, deals and customer interactions."],
    ["Sales Management System", "fa-chart-line", "Monitor sales, targets and performance trends."],
    ["Purchase Management System", "fa-cart-shopping", "Manage purchase orders, vendors and approvals."],
    ["Warehouse Management System", "fa-warehouse", "Organize storage, picking and dispatch operations."],
    ["Asset Management System", "fa-box-archive", "Track company assets, assignments and maintenance."],
    ["Complaint Management System", "fa-comment-dots", "Log, assign and resolve complaints systematically."],
    ["Help Desk System", "fa-headset", "Manage support tickets and customer queries."],
    ["Ticket Booking System", "fa-ticket", "Book and manage tickets for any event or service."],
    ["Bus Reservation System", "fa-bus", "Search routes, book seats and manage bookings."],
    ["Railway Reservation System", "fa-train", "Reserve train seats and track PNR status."],
    ["Flight Booking System", "fa-plane", "Search flights, book tickets and manage trips."],
    ["Hostel Management System", "fa-bed", "Allocate rooms, track fees and manage residents."],
    ["Visitor Management System", "fa-user-check", "Register and track visitors securely."],
    ["Apartment Management System", "fa-building", "Manage flats, residents, dues and maintenance."],
    ["Parking Management System", "fa-square-parking", "Track slots, bookings and parking fees."],
    ["Vehicle Rental System", "fa-car-side", "Rent vehicles with booking and billing built in."],
    ["Car Service Management", "fa-car-on", "Schedule services, track repairs and invoices."],
    ["Event Management System", "fa-calendar-days", "Plan, organize and manage events end to end."],
    ["Marriage Hall Booking System", "fa-ring", "Book halls, manage dates and payments."],
    ["Courier Management System", "fa-box", "Track parcels, delivery status and customers."],
    ["Logistics Management System", "fa-truck", "Coordinate shipments, fleet and deliveries."],
    ["Banking Management System", "fa-piggy-bank", "Manage accounts, transactions and customers."],
    ["Loan Management System", "fa-hand-holding-dollar", "Process loans, EMIs and repayment tracking."],
    ["Insurance Management System", "fa-shield-halved", "Manage policies, claims and customers."],
    ["Expense Tracker", "fa-wallet", "Track income, expenses and budgets visually."],
    ["Personal Finance Manager", "fa-coins", "Plan budgets and monitor personal finances."],
    ["Invoice Management System", "fa-file-invoice-dollar", "Create, send and track invoices easily."],
    ["Billing Software", "fa-file-invoice", "Generate bills and manage customer payments."],
    ["POS Billing System", "fa-cash-register", "Fast point-of-sale billing for retail counters."],
    ["Ecommerce Website", "fa-cart-shopping", "A full online store with cart and checkout."],
    ["Online Shopping Cart", "fa-basket-shopping", "Add products, manage cart and place orders."],
    ["Grocery Store Management", "fa-store", "Manage groceries, stock and daily sales."],
    ["Food Delivery System", "fa-burger", "Order food online with live order tracking."],
    ["Bakery Management System", "fa-bread-slice", "Manage bakery products, orders and sales."],
    ["Agriculture Management System", "fa-tractor", "Track crops, resources and farm activities."],
    ["Crop Prediction Portal", "fa-seedling", "Suggest crops based on soil and season data."],
    ["Dairy Management System", "fa-cow", "Manage milk collection, sales and customers."],
    ["Poultry Farm Management", "fa-feather", "Track birds, feed, eggs and production."],
    ["Pet Care Management", "fa-paw", "Manage pets, appointments and health records."],
    ["Veterinary Clinic System", "fa-hospital-user", "Handle animal patients, visits and treatments."],
    ["NGO Management System", "fa-hands-holding-child", "Manage donors, programs and volunteers."],
    ["Donation Management System", "fa-hand-holding-heart", "Collect, track and report donations."],
    ["Charity Portal", "fa-heart", "Run campaigns and manage charitable giving."],
    ["Volunteer Management", "fa-people-carry-box", "Organize volunteers, tasks and events."],
    ["Alumni Management System", "fa-user-group", "Connect alumni, events and networking."],
    ["Placement Portal", "fa-briefcase", "Manage campus placements and recruiters."],
    ["Internship Portal", "fa-user-clock", "Connect students with internship opportunities."],
    ["Resume Builder", "fa-file-lines", "Create polished resumes from smart templates."],
    ["Job Portal", "fa-briefcase", "Post jobs and connect seekers with employers."],
    ["Freelancing Marketplace", "fa-laptop-code", "Connect freelancers and clients for projects."],
    ["Blog Website", "fa-blog", "Publish, manage and comment on blog posts."],
    ["News Portal", "fa-newspaper", "Publish and categorize news articles."],
    ["Online Learning Platform", "fa-chalkboard-user", "Deliver courses, lessons and progress tracking."],
    ["Course Management System", "fa-book-open", "Manage courses, modules and enrollments."],
    ["Quiz Portal", "fa-circle-question", "Create and attempt quizzes with instant scores."],
    ["Discussion Forum", "fa-comments", "Host threaded discussions and Q&A."],
    ["Chat Application", "fa-message", "Real-time messaging between users."],
    ["File Sharing Portal", "fa-share-nodes", "Upload, share and manage files securely."],
    ["Document Management System", "fa-folder-open", "Store, organize and retrieve documents."],
    ["Task Management System", "fa-list-check", "Plan, assign and track tasks to completion."],
    ["Project Management System", "fa-diagram-project", "Manage projects, teams and milestones."],
    ["Bug Tracking System", "fa-bug", "Report, assign and resolve software bugs."],
    ["Complaint Tracking System", "fa-clipboard-list", "Track complaints from intake to resolution."],
    ["Society Management System", "fa-people-roof", "Manage residents, dues and announcements."],
    ["Election Management System", "fa-check-to-slot", "Run elections, candidates and results."],
    ["Voting Portal", "fa-square-poll-vertical", "Conduct secure online voting and tallies."],
    ["Crime Record Management", "fa-fingerprint", "Maintain crime records and case files."],
    ["Police Management System", "fa-shield", "Manage stations, officers and FIRs."],
    ["Prison Management System", "fa-handcuffs", "Track inmates, cells and records."],
    ["Court Case Management", "fa-gavel", "Manage cases, hearings and judgments."],
    ["Passport Management System", "fa-passport", "Process passport applications and records."],
    ["Passport Appointment Portal", "fa-calendar-check", "Book and manage passport appointments."],
    ["Passport Verification System", "fa-id-card", "Verify passport details and status."],
    ["Tourism Management System", "fa-umbrella-beach", "Manage tour packages, bookings and guides."],
    ["Travel Booking System", "fa-suitcase-rolling", "Plan trips, book travel and manage itineraries."],
    ["Movie Ticket Booking", "fa-film", "Browse shows and book movie seats online."],
    ["Music Library System", "fa-music", "Organize, search and play a music collection."],
    ["Sports Club Management", "fa-futbol", "Manage members, teams and club activities."],
    ["Cricket Tournament Management", "fa-baseball-bat-ball", "Schedule matches, teams and scores."],
    ["Online Auction System", "fa-gavel", "Run live auctions with bidding and winners."],
  ];

  // Icon gradient palettes — cycled across project cards for variety
  const GRADIENTS = [
    "linear-gradient(135deg,#6366f1,#8b5cf6)",
    "linear-gradient(135deg,#3b82f6,#06b6d4)",
    "linear-gradient(135deg,#8b5cf6,#ec4899)",
    "linear-gradient(135deg,#0ea5e9,#6366f1)",
    "linear-gradient(135deg,#f59e0b,#ef4444)",
    "linear-gradient(135deg,#10b981,#3b82f6)",
  ];

  // Customization modules: [label, icon]
  const CUSTOMIZATIONS = [
    ["Authentication", "fa-lock"], ["Admin Panel", "fa-user-shield"], ["Student Panel", "fa-user-graduate"],
    ["Faculty Panel", "fa-chalkboard-user"], ["Dashboard", "fa-gauge-high"], ["Analytics", "fa-chart-pie"],
    ["Charts", "fa-chart-column"], ["REST APIs", "fa-plug"], ["Payment Gateway", "fa-credit-card"],
    ["Email Notifications", "fa-envelope"], ["OTP Login", "fa-key"], ["QR Code", "fa-qrcode"],
    ["Barcode", "fa-barcode"], ["PDF Reports", "fa-file-pdf"], ["Excel Export", "fa-file-excel"],
    ["Cloud Deployment", "fa-cloud"], ["Docker", "fa-brands fa-docker"], ["AI Chatbot", "fa-robot"],
    ["Machine Learning Module", "fa-brain"], ["Recommendation System", "fa-thumbs-up"],
    ["Role Based Access", "fa-users-gear"], ["Dark Theme", "fa-moon"], ["Responsive UI", "fa-mobile-screen"],
    ["Additional Modules", "fa-puzzle-piece"], ["Bug Fixes", "fa-bug-slash"],
  ];

  // Technologies: [name, icon, brand color]
  const TECHNOLOGIES = [
    ["Python", "fa-brands fa-python", "#3776AB"], ["Django", "fa-solid fa-server", "#0C9D58"],
    ["Java", "fa-brands fa-java", "#EA2D2E"], ["Spring Boot", "fa-solid fa-leaf", "#6DB33F"],
    ["C#", "fa-solid fa-hashtag", "#9B4F96"], ["ASP.NET Core", "fa-solid fa-server", "#512BD4"],
    ["Bootstrap", "fa-brands fa-bootstrap", "#7952B3"], ["HTML5", "fa-brands fa-html5", "#E34F26"],
    ["CSS3", "fa-brands fa-css3-alt", "#1572B6"], ["JavaScript", "fa-brands fa-js", "#F7DF1E"],
    ["SQLite", "fa-solid fa-database", "#0EA5E9"], ["MySQL", "fa-solid fa-database", "#4479A1"],
    ["PostgreSQL", "fa-solid fa-database", "#4169E1"], ["SQL Server", "fa-solid fa-database", "#CC2927"],
    ["Git", "fa-brands fa-git-alt", "#F05032"],
    ["GitHub", "fa-brands fa-github", "#8b5cf6"], ["REST API", "fa-solid fa-plug", "#6366f1"],
    ["Chart.js", "fa-solid fa-chart-line", "#FF6384"], ["Font Awesome", "fa-brands fa-font-awesome", "#538DD7"],
  ];

  // Gallery dashboards: [title, icon, gradient]
  const GALLERY = [
    ["Hospital Dashboard", "fa-hospital", "linear-gradient(135deg,#6366f1,#3b82f6)"],
    ["Library Dashboard", "fa-book", "linear-gradient(135deg,#8b5cf6,#6366f1)"],
    ["Gym Dashboard", "fa-dumbbell", "linear-gradient(135deg,#ec4899,#8b5cf6)"],
    ["College Dashboard", "fa-building-columns", "linear-gradient(135deg,#0ea5e9,#6366f1)"],
    ["Inventory Dashboard", "fa-boxes-stacked", "linear-gradient(135deg,#10b981,#3b82f6)"],
    ["Ecommerce Dashboard", "fa-cart-shopping", "linear-gradient(135deg,#f59e0b,#ef4444)"],
  ];

  // Delivery kit items: [label, icon]
  const DELIVERY = [
    ["Source Code Walkthrough", "fa-code"], ["Sample Database", "fa-database"], ["README & Setup Guide", "fa-book"],
    ["ER Diagram", "fa-diagram-project"], ["Flowcharts", "fa-sitemap"], ["Code Reviews", "fa-magnifying-glass"],
    ["Debugging Help", "fa-bug-slash"], ["Deployment Guidance", "fa-cloud-arrow-up"], ["Follow-up Support", "fa-headset"],
  ];

  // Why choose us: [title, icon, description]
  const WHY = [
    ["Learn By Building", "fa-laptop-code", "You write real code with a mentor beside you, not just watch videos."],
    ["Clear Pricing", "fa-tags", "The scope and final price are agreed in writing before you pay."],
    ["Readable Code", "fa-code", "Well-structured examples that are easy to follow and extend."],
    ["Modern UI", "fa-wand-magic-sparkles", "Clean, polished interfaces built with current tools."],
    ["Responsive Design", "fa-mobile-screen-button", "Layouts designed for mobile, tablet and desktop."],
    ["Built For Professionals", "fa-briefcase", "Portfolio, business and internal web apps built to your brief."],
    ["Current Technologies", "fa-microchip", "Django, Spring Boot and ASP.NET Core with good practices."],
    ["Honest By Design", "fa-scale-balanced", "We teach and mentor. We never complete assessed work for students."],
    ["Support After Handover", "fa-headset", "Questions and minor fixes are covered as agreed in your quote."],
  ];

  // Work process steps: [title, icon, description]
  const PROCESS = [
    ["Share Your Goal", "fa-pen-to-square", "Tell us what you want to learn or the website you need."],
    ["Plan Together", "fa-comments", "We agree the scope, timeline and price in writing."],
    ["Build", "fa-code", "Learners code with a mentor. Professionals get a build with regular updates."],
    ["Review", "fa-magnifying-glass", "We go through the code together and fix what needs work."],
    ["Launch", "fa-rocket", "Run it on your computer or put it online with our guidance."],
    ["Support", "fa-headset", "Ask follow-up questions as you keep improving it."],
  ];

  // Simple workflow shown on Home + every project: [label, icon]
  const WORKFLOW = [
    ["Tell us your goal", "fa-comment-dots"],
    ["Agree the plan & price", "fa-file-signature"],
    ["Set up your tools on a call", "fa-screwdriver-wrench"],
    ["Build step by step", "fa-laptop-code"],
    ["Review the code together", "fa-magnifying-glass"],
    ["Launch it & keep learning", "fa-graduation-cap"],
  ];

  // FAQ: [question, answer]
  const FAQ = [
    ["Who is this for?", "Students and beginners who want to learn full-stack development, and IT professionals or businesses who want a website or web app built."],
    ["Will you do my college project for me?", "No. We teach, mentor and review, but we do not complete assignments, projects or reports that will be assessed."],
    ["Can you build a website for my business?", "Yes. Tell us what you need and we will send a written quote with the scope, timeline and price."],
  ];

  /* ---- Shared chrome config (edit these with your real details) ---- */
  const WHATSAPP_NUMBER = "+91 XXXXXXXXXX";            // TODO: your real number
  const WHATSAPP_LINK = "https://wa.me/910000000000"; // TODO: replace 91XXXXXXXXXX
  const EMAIL = "yourmail@gmail.com";
  // The enquiry form stays switched off until the real number is set above
  const WHATSAPP_READY = !WHATSAPP_LINK.includes("0000000000");

  // Contact channels: [label, value, icon, gradient]
  const CONTACTS = [
    ["Email", EMAIL, "fa-solid fa-envelope"],
    ["WhatsApp", WHATSAPP_NUMBER, "fa-brands fa-whatsapp"],
    ["Instagram", "@genzsolutions", "fa-brands fa-instagram"],
    ["LinkedIn", "/company/genzsolutions", "fa-brands fa-linkedin-in"],
    ["GitHub", "/genzsolutions", "fa-brands fa-github"],
    ["Location", "Bangalore, India", "fa-solid fa-location-dot"],
  ];


  // Navigation: [label, href, page-key]
  const NAV_LINKS = [
    ["Home", "index.html", "home"],
    ["Projects", "projects.html", "projects"],
    ["Packages", "packages.html", "packages"],
    ["Assistance", "assistance.html", "assistance"],
    ["Contact", "contact.html", "contact"],
  ];

  // Trust badges: [label, icon]
  const TRUST = [
    ["Written Quotes", "fa-file-signature"], ["Learning First", "fa-graduation-cap"],
    ["Readable Code", "fa-file-code"], ["1-on-1 Live Sessions", "fa-headset"],
    ["Academic Integrity", "fa-scale-balanced"], ["Built To Your Brief", "fa-sliders"],
  ];

  // Detailed deliverables: [title, icon, desc]
  const DELIVERABLES_DETAIL = [
    ["Sample Source Code", "fa-file-code", "Clean, commented Django, Spring Boot or ASP.NET Core code to study and extend."],
    ["Live Code Walkthrough", "fa-video", "We go through how the frontend, backend and database work together."],
    ["Database & ER Diagram", "fa-diagram-project", "A sample database and a clear diagram, so you learn how to design a schema."],
    ["README & Setup Guide", "fa-book", "Step-by-step instructions to install and run the code on your own computer."],
    ["Flowcharts & Diagrams", "fa-sitemap", "Visual explanations of how data moves through the app."],
    ["Practice Tasks", "fa-list-check", "Small features to add yourself, so the concepts stick."],
  ];

  // Deployment add-ons: [platform, icon, price, desc]
  const DEPLOY = [
    ["Render", "fa-solid fa-cloud", "from \u20b9499", "Full-stack hosting that works well with Django. Good for a first live app."],
    ["PythonAnywhere", "fa-brands fa-python", "from \u20b9399", "Beginner-friendly hosting for Python and Django apps."],
    ["Vercel / Netlify", "fa-solid fa-bolt", "from \u20b9299", "Lightning-fast hosting for static or React frontends."],
    ["Railway", "fa-solid fa-train", "from \u20b9599", "Full-stack hosting with a managed database included."],
    ["Custom Domain", "fa-solid fa-globe", "from \u20b9399", "A professional yourproject.com style domain setup."],
    ["AWS / Cloud", "fa-solid fa-server", "Custom quote", "Scalable cloud deployment sized to your exact needs."],
  ];

  // Support procedure steps: [title, icon, desc]
  const SUPPORT_STEPS = [
    ["Book Your Slot", "fa-calendar-check", "Message us on WhatsApp and pick a time that suits you."],
    ["Google Meet Call", "fa-video", "We connect 1-on-1 and share screens."],
    ["Guided Installation", "fa-screwdriver-wrench", "We help you install Python, Java or .NET and the other tools you need."],
    ["Get It Running", "fa-circle-check", "We troubleshoot setup problems with you on your own computer."],
    ["Understand The Code", "fa-graduation-cap", "We explain the code, the flow and the concepts from the ground up."],
    ["Build Your Own Features", "fa-laptop-code", "You add features yourself while we guide and review."],
    ["Practise Explaining", "fa-comments", "Talk through your own code clearly for interviews and discussions."],
    ["Follow-up Support", "fa-headset", "Ask follow-up questions as agreed in your plan."],
  ];

  // What 1-on-1 support includes: [title, icon, desc]
  const SUPPORT_INCLUDES = [
    ["1-on-1 Google Meet", "fa-video", "Screen-shared sessions, not just text replies."],
    ["Setup Help", "fa-circle-check", "Help getting the tools and sample code running on your computer."],
    ["Concepts Explained", "fa-graduation-cap", "Frontend, backend, database and deployment in plain language."],
    ["Code Reviews", "fa-magnifying-glass", "Feedback on code you wrote, with reasons behind every suggestion."],
    ["Debugging Together", "fa-bug-slash", "Learn how to find and fix problems yourself."],
    ["WhatsApp Support", "fa-brands fa-whatsapp", "Ask quick questions between sessions."],
  ];

  // Motivational quotes for students
  const QUOTES = [
    "Don't just finish a project \u2014 understand every line of it.",
    "The best way to learn full-stack development is to build something real.",
    "Code you wrote yourself is the best thing you can show in an interview.",
    "Learn it, build it, launch it.",
  ];

  // FAQ sets \u2014 selected per page via [data-faq]
  const FAQ_PRICING = [
    ["Is the listed price final?", "Listed prices are starting prices. We confirm the scope and final price in writing before you pay anything."],
    ["Will you do my college project for me?", "No. Our student plans are for learning. We do not complete assignments, projects, reports or presentations that will be assessed."],
    ["Can I use the sample code?", "Yes, to learn, experiment and build on. Do not submit it as your own assessed work, and follow your college's rules on outside help."],
    ["Does deployment cost extra?", "Yes, unless your package includes it. Hosting and domain providers also charge their own fees. We tell you the expected costs first."],
    ["How long does it take?", "It depends on the scope. We agree a timeline with you before starting."],
    ["What is the refund policy?", "You get a full refund if work has not started. See the refunds section of our <a href=\"terms.html#refunds\">Terms</a> for other cases."],
  ];
  const FAQ_SUPPORT = [
    ["Will you help me install everything on my PC?", "Yes. We guide you through the setup on Google Meet with screen sharing."],
    ["Do I need experience?", "No. We can start with the basics and move at your pace."],
    ["Do you explain the code?", "Yes, that is the main purpose. We cover the concepts, code flow and logic, and you practise by adding features."],
    ["Can you help with a project I am building for college?", "We can teach the concepts and help you understand errors, if your college allows outside help. You must write and submit your own work."],
    ["Do you support IT professionals too?", "Yes. We build websites and web apps for professionals and businesses, and can explain the code when we hand it over."],
    ["Is support available afterwards?", "Yes. The support period is agreed in your quote."],
  ];

  /* ============================================================ */
  /* RENDER HELPERS                                               */
  /* ============================================================ */

  // Build a single project card column
  function projectCard(item, index) {
    const [name, icon, desc] = item;
    const grad = GRADIENTS[index % GRADIENTS.length];
    const col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4 col-xl-3";
    col.innerHTML = `
      <article class="project-card">
        <div class="project-card__icon" style="background:${grad}">
          <i class="fa-solid ${icon}"></i>
        </div>
        <h3 class="project-card__title">${name}</h3>
        <p class="project-card__desc">${desc}</p>
        <button class="project-card__btn" data-project="${index}">
          View Details <i class="fa-solid fa-arrow-right"></i>
        </button>
      </article>`;
    return col;
  }

  // Projects: state for search + load-more
  const projectState = { term: "", visible: 12, step: 12 };

  // Build the 6-step workflow flow diagram (shared: Home + project modal)
  function workflowHTML(compact) {
    return WORKFLOW.map(([label, icon], i) => `
      <div class="flow-step${compact ? " flow-step--sm" : ""}">
        <span class="flow-step__num">${i + 1}</span>
        <span class="flow-step__icon"><i class="fa-solid ${icon}"></i></span>
        <span class="flow-step__label">${label}</span>
      </div>
      ${i < WORKFLOW.length - 1 ? '<i class="fa-solid fa-chevron-right flow-arrow"></i>' : ""}`
    ).join("");
  }

  // Build the frontend -> backend -> database tech-stack flow (shared)
  function stackFlowHTML(small) {
    return `
      <div class="stack-flow${small ? " stack-flow--sm" : ""}">
        <div class="stack-flow__node">
          <span class="stack-flow__icon"><i class="fa-solid fa-palette"></i></span>
          <strong>Frontend</strong><small>HTML · CSS · JS</small>
        </div>
        <i class="fa-solid fa-arrow-right-long stack-flow__arrow"></i>
        <div class="stack-flow__node">
          <span class="stack-flow__icon"><i class="fa-solid fa-server"></i></span>
          <strong>Backend</strong><small>Django · Spring Boot · ASP.NET</small>
        </div>
        <i class="fa-solid fa-arrow-right-long stack-flow__arrow"></i>
        <div class="stack-flow__node">
          <span class="stack-flow__icon"><i class="fa-solid fa-database"></i></span>
          <strong>Database</strong><small>SQL</small>
        </div>
      </div>`;
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    const empty = $("#projectsEmpty");
    const loadMore = $("#loadMoreBtn");
    const countEl = $("#projectsCount");
    if (!grid) return;

    const term = projectState.term.trim().toLowerCase();
    const filtered = PROJECTS.map((p, i) => ({ p, i }))
      .filter(({ p }) => !term || p[0].toLowerCase().includes(term) || p[2].toLowerCase().includes(term));

    // When searching, show all matches; otherwise paginate
    const searching = term.length > 0;
    const slice = searching ? filtered : filtered.slice(0, projectState.visible);

    grid.innerHTML = "";
    slice.forEach(({ p, i }) => grid.appendChild(projectCard(p, i)));

    empty.classList.toggle("d-none", filtered.length !== 0);
    loadMore.style.display = !searching && projectState.visible < filtered.length ? "" : "none";
    countEl.textContent = `${filtered.length} project${filtered.length === 1 ? "" : "s"}`;

    bindRipples(grid);
  }

  // Render the simpler grids
  function renderGrids() {
    // Home workflow diagram
    const wf = $("#workflowDiagram");
    if (wf) wf.innerHTML = workflowHTML(false);

    // Customization chips
    const cz = $("#customizationGrid");
    if (cz) {
      CUSTOMIZATIONS.forEach(([label, icon], i) => {
        const col = document.createElement("div");
        col.className = "col-6 col-md-4 col-lg-3";
        col.setAttribute("data-aos", "fade-up");
        col.setAttribute("data-aos-delay", String((i % 4) * 60));
        const iconClass = icon.includes("fa-") && icon.includes(" ") ? icon : `fa-solid ${icon}`;
        col.innerHTML = `<div class="custom-chip"><i class="${iconClass}"></i><span>${label}</span></div>`;
        cz.appendChild(col);
      });
    }

    // Technologies
    const tg = $("#techGrid");
    if (tg) {
      TECHNOLOGIES.forEach(([name, icon, color]) => {
        const card = document.createElement("div");
        card.className = "tech-card";
        card.innerHTML = `<i class="${icon}" style="color:${color}"></i><span>${name}</span>`;
        tg.appendChild(card);
      });
    }

    // Gallery
    const gg = $("#galleryGrid");
    if (gg) {
      GALLERY.forEach(([title, icon, grad], i) => {
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";
        col.setAttribute("data-aos", "zoom-in");
        col.setAttribute("data-aos-delay", String((i % 3) * 80));
        col.innerHTML = `
          <div class="gallery-card">
            <div class="gallery-shot" style="background:${grad}" data-title="${title}" data-icon="${icon}">
              <span class="gallery-shot__mock"></span>
              <i class="fa-solid ${icon}"></i>
              <div class="gallery-overlay">
                <button class="btn btn-glass btn-ripple js-preview"><i class="fa-solid fa-eye me-1"></i>Preview</button>
                <a href="contact.html" class="btn btn-gradient btn-ripple"><i class="fa-solid fa-comment-dots me-1"></i>Ask About This</a>
              </div>
            </div>
            <div class="gallery-card__body">
              <span class="gallery-card__title">${title}</span>
            </div>
          </div>`;
        gg.appendChild(col);
      });
    }

    // Delivery kit
    const dg = $("#deliveryGrid");
    if (dg) {
      DELIVERY.forEach(([label, icon], i) => {
        const col = document.createElement("div");
        col.className = "col-sm-6";
        col.setAttribute("data-aos", "fade-up");
        col.setAttribute("data-aos-delay", String((i % 2) * 60));
        col.innerHTML = `<div class="delivery-item"><i class="fa-solid ${icon}"></i><span>${label}</span></div>`;
        dg.appendChild(col);
      });
    }

    // Why choose us
    const wg = $("#whyGrid");
    if (wg) {
      WHY.forEach(([title, icon, desc], i) => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-lg-4";
        col.setAttribute("data-aos", "fade-up");
        col.setAttribute("data-aos-delay", String((i % 3) * 80));
        col.innerHTML = `
          <div class="why-card">
            <div class="why-card__icon"><i class="fa-solid ${icon}"></i></div>
            <h4>${title}</h4><p>${desc}</p>
          </div>`;
        wg.appendChild(col);
      });
    }

    // Process timeline
    const pt = $("#processTimeline");
    if (pt) {
      PROCESS.forEach(([title, icon, desc], i) => {
        const item = document.createElement("div");
        item.className = "tl-item";
        item.setAttribute("data-aos", "fade-left");
        item.setAttribute("data-aos-delay", String((i % 2) * 80));
        item.innerHTML = `
          <div class="tl-node">${i + 1}</div>
          <div class="tl-card"><h4><i class="fa-solid ${icon}"></i>${title}</h4><p>${desc}</p></div>`;
        pt.appendChild(item);
      });
    }

    // FAQ accordion is rendered per page in renderFaq()

    // Contact cards
    const cg = $("#contactGrid");
    if (cg) {
      CONTACTS.forEach(([label, value, icon], i) => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-lg-12";
        col.setAttribute("data-aos", "fade-right");
        col.setAttribute("data-aos-delay", String((i % 3) * 60));
        col.innerHTML = `
          <div class="contact-card">
            <div class="contact-card__icon"><i class="${icon}"></i></div>
            <div>
              <div class="contact-card__label">${label}</div>
              <div class="contact-card__value">${value}</div>
            </div>
          </div>`;
        cg.appendChild(col);
      });
    }
  }

  /* ============================================================ */
  /* PROJECT DETAILS MODAL                                        */
  /* ============================================================ */
  function openProjectModal(index) {
    const [name, icon, desc] = PROJECTS[index];
    const grad = GRADIENTS[index % GRADIENTS.length];
    $("#projectModalTitle").innerHTML = `<i class="fa-solid fa-cube me-2"></i>${name}`;
    $("#projectModalBody").innerHTML = `
      <div class="modal-detail-icon" style="background:${grad}"><i class="fa-solid ${icon}"></i></div>
      <p class="mb-2"><strong>${name}</strong></p>
      <p class="text-mute">${desc}</p>
      <p class="mb-1 mt-3"><strong>What you can learn by building this:</strong></p>
      <ul class="modal-detail-list">
        <li><i class="fa-solid fa-check"></i> Create, read, update and delete (CRUD) operations</li>
        <li><i class="fa-solid fa-check"></i> Login, roles and an admin dashboard</li>
        <li><i class="fa-solid fa-check"></i> Responsive pages with Bootstrap</li>
        <li><i class="fa-solid fa-check"></i> Database design and queries</li>
        <li><i class="fa-solid fa-check"></i> Running and deploying a full-stack app</li>
      </ul>
      <p class="text-mute mt-3 mb-0"><small>For learning and personal or business use. We do not complete assessed work. <a href="academic-integrity.html"><u>Academic integrity policy</u></a></small></p>

      <div class="modal-flow">
        <p class="modal-flow__title"><i class="fa-solid fa-diagram-project"></i> Tech Stack Flow</p>
        ${stackFlowHTML(true)}
      </div>

      <div class="modal-flow">
        <p class="modal-flow__title"><i class="fa-solid fa-route"></i> How We'll Work Together</p>
        <div class="flow-diagram flow-diagram--modal">${workflowHTML(true)}</div>
      </div>`;
    const modal = bootstrap.Modal.getOrCreateInstance($("#projectModal"));
    modal.show();
  }

  /* ============================================================ */
  /* LIGHTBOX (gallery)                                           */
  /* ============================================================ */
  function openLightbox(title, icon, grad) {
    const lb = $("#lightbox");
    $("#lightboxContent").innerHTML = `
      <div class="lightbox__shot" style="background:${grad}">
        <span class="gallery-shot__mock"></span>
        <i class="fa-solid ${icon}"></i>
      </div>
      <div class="lightbox__caption">${title}</div>`;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    const lb = $("#lightbox");
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ============================================================ */
  /* RIPPLE EFFECT                                                */
  /* ============================================================ */
  function bindRipples(ctx = document) {
    $$(".btn-ripple", ctx).forEach((btn) => {
      if (btn.dataset.ripple) return;
      btn.dataset.ripple = "1";
      btn.addEventListener("click", function (e) {
        const circle = document.createElement("span");
        const d = Math.max(btn.clientWidth, btn.clientHeight);
        const r = btn.getBoundingClientRect();
        circle.className = "ripple";
        circle.style.width = circle.style.height = d + "px";
        circle.style.left = e.clientX - r.left - d / 2 + "px";
        circle.style.top = e.clientY - r.top - d / 2 + "px";
        btn.appendChild(circle);
        setTimeout(() => circle.remove(), 650);
      });
    });
  }

  /* ============================================================ */
  /* ANIMATED COUNTERS                                            */
  /* ============================================================ */
  function animateCounter(el) {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    if (REDUCED) { el.textContent = target + suffix; return; }
    const dur = 1600;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }

  /* ============================================================ */
  /* TYPING EFFECT                                                */
  /* ============================================================ */
  function initTyping() {
    const el = $("#typedText");
    if (!el) return;
    const words = ["Django CRUD apps", "Spring Boot apps", "ASP.NET Core apps", "responsive dashboards", "admin panels", "REST APIs", "websites for professionals"];
    if (REDUCED) { el.textContent = words[0]; return; }
    let w = 0, c = 0, deleting = false;
    function loop() {
      const word = words[w];
      el.textContent = word.slice(0, c);
      if (!deleting && c < word.length) { c++; setTimeout(loop, 80); }
      else if (!deleting && c === word.length) { deleting = true; setTimeout(loop, 1600); }
      else if (deleting && c > 0) { c--; setTimeout(loop, 40); }
      else { deleting = false; w = (w + 1) % words.length; setTimeout(loop, 250); }
    }
    loop();
  }

  /* ============================================================ */
  /* HERO CODE MOCKUP ROTATOR (Django <-> Spring Boot)           */
  /* ============================================================ */
  const MOCKUPS = [
    {
      file: "views.py \u2014 GenZ",
      icon: "fa-brands fa-python",
      label: "Django",
      sub: "Python \u00b7 Full Stack",
      code:
`<span class="c-key">from</span> django.shortcuts <span class="c-key">import</span> render
<span class="c-key">from</span> .models <span class="c-key">import</span> Project

<span class="c-key">def</span> <span class="c-fn">dashboard</span>(request):
    projects = Project.objects.<span class="c-fn">all</span>()
    <span class="c-key">return</span> render(
        request,
        <span class="c-str">"dashboard.html"</span>,
        {<span class="c-str">"projects"</span>: projects},
    )`
    },
    {
      file: "ProjectController.java \u2014 GenZ",
      icon: "fa-brands fa-java",
      label: "Spring Boot",
      sub: "Java \u00b7 Full Stack",
      code:
`<span class="c-key">@RestController</span>
<span class="c-key">@RequestMapping</span>(<span class="c-str">"/projects"</span>)
<span class="c-key">public class</span> <span class="c-fn">ProjectController</span> {

    <span class="c-key">@Autowired</span>
    ProjectRepository repo;

    <span class="c-key">@GetMapping</span>
    <span class="c-key">public</span> List&lt;Project&gt; <span class="c-fn">all</span>() {
        <span class="c-key">return</span> repo.<span class="c-fn">findAll</span>();
    }
}`
    },
    {
      file: "ProjectsController.cs \u2014 GenZ",
      icon: "fa-solid fa-hashtag",
      label: "ASP.NET Core",
      sub: "C# \u00b7 Full Stack",
      code:
`<span class="c-key">[ApiController]</span>
<span class="c-key">[Route(</span><span class="c-str">"projects"</span><span class="c-key">)]</span>
<span class="c-key">public class</span> <span class="c-fn">ProjectsController</span> : ControllerBase
{
    <span class="c-key">private readonly</span> AppDbContext _db;

    <span class="c-key">[HttpGet]</span>
    <span class="c-key">public</span> IEnumerable&lt;Project&gt; <span class="c-fn">All</span>() =&gt;
        _db.Projects.<span class="c-fn">ToList</span>();
}`
    }
  ];

  function initMockupRotator() {
    const codeEl = $("#mockupCode");
    if (!codeEl) return;
    const fileEl = $("#mockupFile");
    const icon = $("#mockupCardIcon");
    const label = $("#mockupCardLabel");
    const sub = $("#mockupCardSub");
    if (REDUCED) return; // keep the initial Django snippet, no motion
    codeEl.style.transition = "opacity .3s ease";
    let i = 0;
    setInterval(() => {
      i = (i + 1) % MOCKUPS.length;
      const m = MOCKUPS[i];
      codeEl.style.opacity = "0";
      setTimeout(() => {
        codeEl.innerHTML = m.code;
        if (fileEl) fileEl.textContent = m.file;
        if (icon) icon.className = m.icon;
        if (label) label.textContent = m.label;
        if (sub) sub.textContent = m.sub;
        codeEl.style.opacity = "1";
      }, 300);
    }, 4000);
  }

  /* ============================================================ */
  /* THEME TOGGLE                                                 */
  /* ============================================================ */
  function initTheme() {
    const root = document.documentElement;
    const saved = localStorage.getItem("cf_theme");
    if (saved) root.setAttribute("data-theme", saved);
    $("#themeToggle")?.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("cf_theme", next);
    });
  }

  /* ============================================================ */
  /* SCROLL UI: progress, navbar, back-to-top, active link        */
  /* ============================================================ */
  function initScrollUI() {
    const progress = $("#scrollProgress");
    const header = $("#siteHeader");
    const toTop = $("#backToTop");

    let queued = false;
    function update() {
      queued = false;
      const top = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${h > 0 ? top / h : 0})`;
      header?.classList.toggle("is-scrolled", top > 10);
      toTop?.classList.toggle("is-visible", top > 500);
    }
    function onScroll() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toTop?.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" }));

    // Close mobile menu when a link is clicked
    $$("#mainNav .nav-link, #mainNav .btn").forEach((l) =>
      l.addEventListener("click", () => {
        const collapse = bootstrap.Collapse.getInstance($("#mainNav"));
        if (collapse && $("#mainNav").classList.contains("show")) collapse.hide();
      })
    );
  }

  /* ============================================================ */
  /* COUNTER OBSERVER                                             */
  /* ============================================================ */
  function initCounters() {
    const nums = $$(".stat__num");
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { animateCounter(en.target); obs.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach((n) => io.observe(n));
  }

  /* ============================================================ */
  /* FORMS                                                        */
  /* ============================================================ */
  function initForms() {
    const form = $("#quoteForm");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      ["#fullName", "#email", "#description", "#consent"].forEach((sel) => {
        const f = $(sel);
        const valid = f.checkValidity();
        f.classList.toggle("is-invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { $(".is-invalid", form).focus(); return; }

      const status = $("#formStatus");
      status.hidden = false;
      if (!WHATSAPP_READY) {
        status.textContent = "This form is not connected yet, so nothing was sent. Please check back soon.";
        return;
      }
      const message = $$("[data-label]", form)
        .filter((f) => f.value.trim())
        .map((f) => `${f.dataset.label}: ${f.value.trim()}`)
        .join("\n");
      window.open(`${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      status.textContent = "WhatsApp should now be open with your details filled in. Press send there to reach us.";
    });
  }

  /* ============================================================ */
  /* EVENT DELEGATION (projects + gallery)                        */
  /* ============================================================ */
  function initDelegation() {
    // Project "View Details"
    $("#projectsGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project]");
      if (btn) openProjectModal(+btn.dataset.project);
    });

    // Project search
    $("#projectSearch")?.addEventListener("input", (e) => {
      projectState.term = e.target.value;
      projectState.visible = 12;
      renderProjects();
    });

    // Load more
    $("#loadMoreBtn")?.addEventListener("click", () => {
      projectState.visible += projectState.step;
      renderProjects();
    });

    // Gallery preview -> lightbox
    $("#galleryGrid")?.addEventListener("click", (e) => {
      const prev = e.target.closest(".js-preview");
      if (!prev) return;
      e.preventDefault();
      const shot = prev.closest(".gallery-card").querySelector(".gallery-shot");
      openLightbox(shot.dataset.title, shot.dataset.icon, shot.style.background);
    });

    // Lightbox close
    $("#lightboxClose")?.addEventListener("click", closeLightbox);
    $("#lightbox")?.addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }

  /* ============================================================ */
  /* PRELOADER                                                    */
  /* ============================================================ */
  function hidePreloader() {
    const pre = $("#preloader");
    if (!pre || pre.classList.contains("is-done")) return;
    pre.classList.add("is-done");
    setTimeout(() => pre.remove(), 700);
  }

  /* ============================================================ */
  /* SCROLL ANIMATIONS (AOS)                                      */
  /* ============================================================ */
  function initAnimations() {
    if (window.AOS) {
      AOS.init({ duration: 800, easing: "ease-out-cubic", once: true, offset: 80, disable: REDUCED });
    }
  }

  /* ============================================================ */
  /* SHARED CHROME INJECTION (nav, footer, announce, WhatsApp)    */
  /* ============================================================ */
  function injectChrome() {
    const body = document.body;
    const page = body.dataset.page || "home";

    // Decorative + progress (prepend so they sit behind content)
    if (!$("#scrollProgress")) {
      const sp = document.createElement("div");
      sp.id = "scrollProgress";
      sp.className = "scroll-progress";
      body.insertBefore(sp, body.firstChild);
    }
    if (!$(".bg-decor")) {
      const decor = document.createElement("div");
      decor.className = "bg-decor";
      decor.setAttribute("aria-hidden", "true");
      decor.innerHTML = `
        <span class="blob blob--1"></span>
        <span class="blob blob--2"></span>
        <span class="blob blob--3"></span>`;
      body.insertBefore(decor, body.firstChild);
    }

    const main = $("main");

    // Announce bar + sticky header
    if (!$("#siteHeader") && main) {
      const navItems = NAV_LINKS.map(([label, href, key]) =>
        `<li class="nav-item"><a class="nav-link ${key === page ? "active" : ""}" href="${href}">${label}</a></li>`
      ).join("");

      const wrap = document.createElement("div");
      wrap.innerHTML = `
        <div class="announce-bar" id="announceBar">
          <div class="container announce-bar__inner">
            <p class="announce-bar__text">
              <i class="fa-solid fa-graduation-cap"></i>
              <span>Learn full-stack development from <strong>&#8377;150</strong>, or get a website built.</span>
              <a href="${WHATSAPP_LINK}" target="_blank" rel="noopener" class="announce-bar__cta">
                <i class="fa-brands fa-whatsapp"></i> Chat now
              </a>
            </p>
            <button class="announce-bar__close" id="announceClose" aria-label="Dismiss announcement">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <header class="site-header" id="siteHeader">
          <nav class="navbar navbar-expand-lg container">
            <a class="navbar-brand brand d-flex align-items-center gap-2" href="index.html">
              <span class="brand-mark"><span class="brand-mark__g">G</span><span class="brand-mark__z">Z</span></span>
              <span class="brand-text">GenZ<span class="brand-text__accent">Solutions</span></span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
              aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
              <span class="toggler-bar"></span><span class="toggler-bar"></span><span class="toggler-bar"></span>
            </button>
            <div class="collapse navbar-collapse" id="mainNav">
              <ul class="navbar-nav ms-auto align-items-lg-center site-nav">${navItems}</ul>
              <div class="d-flex align-items-center gap-2 ms-lg-3 mt-3 mt-lg-0">
                <button id="themeToggle" class="theme-toggle" aria-label="Toggle dark / light mode" title="Toggle theme">
                  <i class="fa-solid fa-sun theme-toggle__sun"></i>
                  <i class="fa-solid fa-moon theme-toggle__moon"></i>
                </button>
                <a href="contact.html" class="btn btn-gradient btn-ripple">Get a Quote</a>
              </div>
            </div>
          </nav>
        </header>`;
      while (wrap.firstElementChild) body.insertBefore(wrap.firstElementChild, main);
    }

    // Footer + back-to-top + floating WhatsApp
    if (!$(".footer")) {
      const f = document.createElement("div");
      f.innerHTML = `
        <footer class="footer">
          <div class="container">
            <div class="row g-4">
              <div class="col-lg-4">
                <a class="navbar-brand brand d-flex align-items-center gap-2 mb-3" href="index.html">
                  <span class="brand-mark"><span class="brand-mark__g">G</span><span class="brand-mark__z">Z</span></span>
                  <span class="brand-text">GenZ<span class="brand-text__accent">Solutions</span></span>
                </a>
                <p class="footer__about">Full-stack mentoring for students and beginners, and websites for IT professionals and businesses. Python Django, Java Spring Boot &amp; ASP.NET Core.</p>
              </div>
              <div class="col-6 col-lg-2">
                <h5 class="footer__title">Quick Links</h5>
                <ul class="footer__links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="projects.html">Projects</a></li>
                  <li><a href="packages.html">Packages</a></li>
                  <li><a href="assistance.html">Assistance</a></li>
                </ul>
              </div>
              <div class="col-6 col-lg-2">
                <h5 class="footer__title">Services</h5>
                <ul class="footer__links">
                  <li><a href="contact.html">Get a Quote</a></li>
                  <li><a href="projects.html#gallery">Design Concepts</a></li>
                  <li><a href="packages.html#deploy">Deployment</a></li>
                  <li><a href="assistance.html">1-on-1 Support</a></li>
                </ul>
              </div>
              <div class="col-lg-4">
                <h5 class="footer__title">Connect</h5>
                <div class="footer__social">
                  <a href="${WHATSAPP_LINK}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                </div>
                <p class="footer__contact"><i class="fa-solid fa-envelope"></i> ${EMAIL}</p>
                <ul class="footer__links footer__links--inline">
                  <li><a href="terms.html">Terms</a></li>
                  <li><a href="terms.html#refunds">Refunds</a></li>
                  <li><a href="privacy.html">Privacy</a></li>
                  <li><a href="academic-integrity.html">Academic Integrity</a></li>
                </ul>
              </div>
            </div>
            <hr class="footer__divider" />
            <p class="footer__copy">&copy; 2026 GenZ Solutions. All Rights Reserved.</p>
          </div>
        </footer>
        <button id="backToTop" class="back-to-top" aria-label="Back to top" title="Back to top"><i class="fa-solid fa-arrow-up"></i></button>
        <a class="wa-float" href="${WHATSAPP_LINK}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <i class="fa-brands fa-whatsapp"></i>
          <span class="wa-float__label">Chat 1-on-1</span>
        </a>`;
      while (f.firstElementChild) body.appendChild(f.firstElementChild);
    }
  }

  /* ============================================================ */
  /* PAGE-SPECIFIC EXTRA GRIDS                                    */
  /* ============================================================ */
  function iconClass(icon) { return icon.includes(" ") ? icon : "fa-solid " + icon; }

  function renderCardGrid(sel, items, perRow) {
    const grid = $(sel);
    if (!grid) return;
    items.forEach(([title, icon, desc], i) => {
      const col = document.createElement("div");
      col.className = perRow || "col-sm-6 col-lg-4";
      col.setAttribute("data-aos", "fade-up");
      col.setAttribute("data-aos-delay", String((i % 3) * 80));
      col.innerHTML = `
        <div class="why-card">
          <div class="why-card__icon"><i class="${iconClass(icon)}"></i></div>
          <h4>${title}</h4><p>${desc}</p>
        </div>`;
      grid.appendChild(col);
    });
  }

  function renderExtras() {
    // Trust badges
    const tg = $("#trustGrid");
    if (tg) {
      TRUST.forEach(([label, icon], i) => {
        const col = document.createElement("div");
        col.className = "col-6 col-md-4 col-lg-2";
        col.setAttribute("data-aos", "zoom-in");
        col.setAttribute("data-aos-delay", String((i % 6) * 60));
        col.innerHTML = `
          <div class="trust-badge glass">
            <i class="${iconClass(icon)}"></i>
            <span>${label}</span>
          </div>`;
        tg.appendChild(col);
      });
    }

    // Deliverables (detailed) + Support includes reuse the why-card layout
    renderCardGrid("#deliverablesGrid", DELIVERABLES_DETAIL);
    renderCardGrid("#supportIncludesGrid", SUPPORT_INCLUDES);

    // Deployment cards
    const dg = $("#deployGrid");
    if (dg) {
      DEPLOY.forEach(([platform, icon, price, desc], i) => {
        const col = document.createElement("div");
        col.className = "col-sm-6 col-lg-4";
        col.setAttribute("data-aos", "fade-up");
        col.setAttribute("data-aos-delay", String((i % 3) * 80));
        col.innerHTML = `
          <div class="deploy-card glass h-100">
            <div class="deploy-card__top">
              <span class="deploy-card__icon"><i class="${iconClass(icon)}"></i></span>
              <span class="deploy-card__price">${price}</span>
            </div>
            <h3 class="deploy-card__title">${platform}</h3>
            <p class="deploy-card__text">${desc}</p>
          </div>`;
        dg.appendChild(col);
      });
    }

    // Support procedure timeline (reuse timeline markup)
    const st = $("#supportTimeline");
    if (st) {
      SUPPORT_STEPS.forEach(([title, icon, desc], i) => {
        const item = document.createElement("div");
        item.className = "tl-item";
        item.setAttribute("data-aos", "fade-left");
        item.setAttribute("data-aos-delay", String((i % 2) * 80));
        item.innerHTML = `
          <div class="tl-node">${i + 1}</div>
          <div class="tl-card"><h4><i class="${iconClass(icon)}"></i>${title}</h4><p>${desc}</p></div>`;
        st.appendChild(item);
      });
    }

    $$("[data-email]").forEach((el) => { el.textContent = EMAIL; });
    renderFaq();
    initQuoteRotator();
  }

  /* ============================================================ */
  /* FAQ (per-page set)                                          */
  /* ============================================================ */
  function renderFaq() {
    const fa = $("#faqAccordion");
    if (!fa) return;
    const sets = { pricing: FAQ_PRICING, support: FAQ_SUPPORT };
    const set = sets[fa.dataset.faq] || FAQ;
    fa.innerHTML = "";
    set.forEach(([q, a], i) => {
      const item = document.createElement("div");
      item.className = "accordion-item";
      item.innerHTML = `
        <h2 class="accordion-header" id="faqH${i}">
          <button class="accordion-button ${i === 0 ? "" : "collapsed"}" type="button"
            data-bs-toggle="collapse" data-bs-target="#faqC${i}"
            aria-expanded="${i === 0}" aria-controls="faqC${i}">${q}</button>
        </h2>
        <div id="faqC${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}"
          aria-labelledby="faqH${i}" data-bs-parent="#faqAccordion">
          <div class="accordion-body">${a}</div>
        </div>`;
      fa.appendChild(item);
    });
  }

  /* ============================================================ */
  /* MOTIVATIONAL QUOTE ROTATOR                                   */
  /* ============================================================ */
  function initQuoteRotator() {
    const el = $("#quoteRotator");
    if (!el) return;
    let i = 0;
    el.textContent = QUOTES[0];
    if (REDUCED) return;
    setInterval(() => {
      i = (i + 1) % QUOTES.length;
      el.style.opacity = "0";
      setTimeout(() => { el.textContent = QUOTES[i]; el.style.opacity = "1"; }, 350);
    }, 4500);
  }

  /* ============================================================ */
  /* ANNOUNCEMENT BAR                                             */
  /* ============================================================ */
  function initAnnounce() {
    const bar = $("#announceBar");
    if (!bar) return;
    if (localStorage.getItem("cf_announce") === "0") { bar.remove(); return; }
    $("#announceClose")?.addEventListener("click", () => {
      bar.remove();
      localStorage.setItem("cf_announce", "0");
    });
  }

  /* ============================================================ */
  /* INIT                                                         */
  /* ============================================================ */
  function init() {
    injectChrome();
    initTheme();
    renderProjects();
    renderGrids();
    renderExtras();
    bindRipples();
    initDelegation();
    initTyping();
    initMockupRotator();
    initCounters();
    initScrollUI();
    initAnnounce();
    initForms();
    initAnimations();
    // Don't let a slow font or CDN keep the page covered
    setTimeout(hidePreloader, 1200);
  }

  // Render as soon as DOM is parsed so content is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Hide preloader once everything (images/fonts) has loaded
  window.addEventListener("load", () => setTimeout(hidePreloader, 350));
})();
