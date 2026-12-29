/* =================================================================
   GenZ Solutions — components.js
   Reusable custom elements. Use them in any page as plain HTML tags:
     <stack-showcase>  hero code window that rotates through the stacks
     <tech-marquee>    moving strip of technologies
     <stack-cards>     one card per stack, linking to the enquiry form
     <brace-cursor>    braces that follow the pointer (added automatically)
   To add a stack, add one entry to STACKS.
   ================================================================= */
(function () {
  "use strict";

  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;

  const key = (s) => `<span class="c-key">${s}</span>`;
  const fn = (s) => `<span class="c-fn">${s}</span>`;
  const str = (s) => `<span class="c-str">${s}</span>`;

  // `tech` must match an option in the Technology list on contact.html
  const STACKS = [
    {
      name: "Django", icon: "fa-brands fa-python", accent: "#34d399", tech: "Python Django",
      file: "views.py", host: "localhost:8000", db: "SQLite · PostgreSQL",
      text: "Go from idea to working app quickly, with an admin panel and login built in.",
      points: ["Admin dashboards", "Content and booking sites", "REST APIs"],
      bars: [45, 70, 55, 88, 64, 96],
      code: [
        `${key("from")} django.shortcuts ${key("import")} render`,
        `${key("from")} .models ${key("import")} Project`,
        "",
        `${key("def")} ${fn("dashboard")}(request):`,
        `    projects = Project.objects.${fn("all")}()`,
        `    ${key("return")} ${fn("render")}(`,
        "        request,",
        `        ${str('"dashboard.html"')},`,
        `        {${str('"projects"')}: projects},`,
        "    )",
      ],
    },
    {
      name: "Spring Boot", icon: "fa-brands fa-java", accent: "#fb923c", tech: "Java Spring Boot",
      file: "ProjectController.java", host: "localhost:8080", db: "MySQL · PostgreSQL",
      text: "Structured Java backends for business apps that need clear layers and security.",
      points: ["Business systems", "Secure REST APIs", "Role-based access"],
      bars: [60, 48, 82, 58, 92, 76],
      code: [
        key("@RestController"),
        `${key("@RequestMapping")}(${str('"/projects"')})`,
        `${key("class")} ${fn("ProjectController")} {`,
        "",
        `    ${key("@Autowired")}`,
        "    ProjectRepository repo;",
        "",
        `    ${key("@GetMapping")}`,
        `    List&lt;Project&gt; ${fn("all")}() {`,
        `        ${key("return")} repo.${fn("findAll")}();`,
        "    }",
        "}",
      ],
    },
    {
      name: "ASP.NET Core", icon: "fa-solid fa-hashtag", accent: "#a78bfa", tech: "ASP.NET Core (C#)",
      file: "ProjectsController.cs", host: "localhost:5000", db: "SQL Server · PostgreSQL",
      text: "Fast C# web apps and APIs that fit well with Microsoft tools and SQL Server.",
      points: ["Company portals", "Web APIs", "Reports and dashboards"],
      bars: [72, 90, 50, 78, 62, 86],
      code: [
        key("[ApiController]"),
        `${key("[Route(")}${str('"projects"')}${key(")]")}`,
        `${key("class")} ${fn("ProjectsController")}`,
        "    : ControllerBase",
        "{",
        `    ${key("readonly")} AppDbContext _db;`,
        "",
        `    ${key("[HttpGet]")}`,
        `    ${key("public")} List&lt;Project&gt; ${fn("All")}()`,
        `        =&gt; _db.Projects.${fn("ToList")}();`,
        "}",
      ],
    },
    {
      name: "Frontend", icon: "fa-solid fa-palette", accent: "#22d3ee", tech: "Frontend only",
      file: "app.js", host: "localhost:5500", db: "Works with any backend",
      text: "Responsive, modern pages in HTML, CSS and JavaScript, on their own or with a backend.",
      points: ["Portfolios", "Landing pages", "Business websites"],
      bars: [38, 58, 74, 66, 84, 98],
      code: [
        `${key("const")} grid = document`,
        `  .${fn("querySelector")}(${str('"#projects"')});`,
        "",
        `${key("const")} res = ${key("await")} ${fn("fetch")}(`,
        `  ${str('"/api/projects"')}`,
        ");",
        `${key("const")} projects = ${key("await")} res.${fn("json")}();`,
        "",
        "grid.append(",
        `  ...projects.${fn("map")}(${fn("card")})`,
        ");",
      ],
    },
  ];

  const TECH = [
    ["Python", "fa-brands fa-python"], ["Django", "fa-solid fa-server"], ["Java", "fa-brands fa-java"],
    ["Spring Boot", "fa-solid fa-leaf"], ["C#", "fa-solid fa-hashtag"], ["ASP.NET Core", "fa-solid fa-cube"],
    ["HTML5", "fa-brands fa-html5"], ["CSS3", "fa-brands fa-css3-alt"], ["JavaScript", "fa-brands fa-js"],
    ["Bootstrap", "fa-brands fa-bootstrap"], ["PostgreSQL", "fa-solid fa-database"], ["MySQL", "fa-solid fa-database"],
    ["SQL Server", "fa-solid fa-database"], ["REST APIs", "fa-solid fa-plug"], ["Git", "fa-brands fa-git-alt"],
  ];

  /* ---------------------------------------------------------------- */
  class StackShowcase extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.innerHTML = `
        <div class="showcase__tabs" role="tablist" aria-label="Technologies we build with">
          ${STACKS.map((s, i) => `
            <button type="button" role="tab" id="stackTab${i}" aria-controls="stackPanel" style="--accent:${s.accent}">
              <i class="${s.icon}" aria-hidden="true"></i>${s.name}<span class="showcase__progress"></span>
            </button>`).join("")}
        </div>
        <div class="showcase__window" role="tabpanel" id="stackPanel">
            <div class="showcase__bar">
              <span class="dot dot--red"></span><span class="dot dot--amber"></span><span class="dot dot--green"></span>
              <span class="showcase__file"></span>
              <button type="button" class="showcase__pause"></button>
            </div>
            <div class="showcase__body">
              <pre><code></code></pre>
              <div class="showcase__app" aria-hidden="true">
                <span class="showcase__host"></span>
                <strong>Dashboard</strong>
                <div class="showcase__bars">${"<span></span>".repeat(6)}</div>
                <span class="showcase__row"></span><span class="showcase__row"></span>
              </div>
            </div>
        </div>
        <div class="showcase__chips">
          <div class="showcase__chip"><i class="fa-solid fa-database" aria-hidden="true"></i><span><strong>Database</strong><small class="showcase__db"></small></span></div>
          <div class="showcase__chip"><i class="fa-solid fa-video" aria-hidden="true"></i><span><strong>1-on-1 Mentoring</strong><small>Live on Google Meet</small></span></div>
        </div>`;

      this.tabs = [...this.querySelectorAll('[role="tab"]')];
      this.pause = this.querySelector(".showcase__pause");

      this.tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => { this.stopAuto(); this.show(i); });
        // The progress bar is also the timer, so pausing it pauses the rotation
        tab.querySelector(".showcase__progress").addEventListener("animationend", () => this.show((i + 1) % STACKS.length));
      });
      this.querySelector('[role="tablist"]').addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = (this.index + step + STACKS.length) % STACKS.length;
        this.stopAuto();
        this.show(next);
        this.tabs[next].focus();
      });
      this.pause.addEventListener("click", () => {
        root.toggleAttribute("data-motion-off");
        this.labelPause();
      });

      if (REDUCED) this.pause.remove();
      else {
        this.classList.add("is-auto");
        new IntersectionObserver(([e]) => this.classList.toggle("is-offscreen", !e.isIntersecting)).observe(this);
      }
      this.labelPause();
      this.show(0);
    }

    stopAuto() { this.classList.remove("is-auto"); }

    labelPause() {
      const off = root.hasAttribute("data-motion-off");
      this.pause.setAttribute("aria-label", off ? "Play animations" : "Pause animations");
      this.pause.title = off ? "Play animations" : "Pause animations";
      this.pause.innerHTML = `<i class="fa-solid ${off ? "fa-play" : "fa-pause"}" aria-hidden="true"></i>`;
    }

    show(i) {
      const s = STACKS[i];
      this.index = i;
      this.style.setProperty("--accent", s.accent);
      this.tabs.forEach((t, n) => {
        t.setAttribute("aria-selected", String(n === i));
        t.tabIndex = n === i ? 0 : -1;
      });
      this.querySelector("#stackPanel").setAttribute("aria-labelledby", `stackTab${i}`);
      this.querySelector(".showcase__file").textContent = s.file;
      this.querySelector(".showcase__host").textContent = s.host;
      this.querySelector(".showcase__db").textContent = s.db;
      this.querySelector("code").innerHTML = s.code
        .map((line, n) => `<span class="code-line" style="--i:${n}">${line || " "}</span>`).join("");
      this.querySelectorAll(".showcase__bars span").forEach((b, n) => { b.style.transform = `scaleY(${s.bars[n] / 100})`; });
    }
  }

  /* ---------------------------------------------------------------- */
  class TechMarquee extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      const list = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ""}>${TECH.map(([name, icon]) =>
        `<li><i class="${icon}" aria-hidden="true"></i>${name}</li>`).join("")}</ul>`;
      this.innerHTML = `<div class="marquee__track">${list(false)}${list(true)}</div>`;
    }
  }

  /* ---------------------------------------------------------------- */
  class StackCards extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.innerHTML = STACKS.map((s, i) => `
        <article class="stack-card" data-aos="fade-up" data-aos-delay="${i * 70}" style="--accent:${s.accent}">
          <span class="stack-card__icon"><i class="${s.icon}" aria-hidden="true"></i></span>
          <h3>${s.name}</h3>
          <p>${s.text}</p>
          <ul>${s.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          <a href="contact.html?tech=${encodeURIComponent(s.tech)}">Start with ${s.name}<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </article>`).join("");
    }
  }

  /* ---------------------------------------------------------------- */
  // The arrow itself is a native CSS cursor, so pointing never waits for JavaScript.
  // This element only adds the braces that trail behind it.
  class BraceCursor extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      this.ready = true;
      this.setAttribute("aria-hidden", "true");
      this.innerHTML = "<span>{</span><span>}</span>";
      const ACTION = "a[href], button, select, label, summary, [role='button']";
      const TEXT = "input:not([type='checkbox']), textarea";
      let tx = 0, ty = 0, x = 0, y = 0, last = 0, running = false;

      const frame = (now) => {
        const ease = 1 - Math.exp(-(now - last) / 45);
        last = now;
        x += (tx - x) * ease;
        y += (ty - y) * ease;
        this.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        running = Math.abs(tx - x) + Math.abs(ty - y) > 0.2;
        if (running) requestAnimationFrame(frame);
      };
      addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        tx = e.clientX; ty = e.clientY;
        if (!this.classList.contains("is-on")) { x = tx; y = ty; this.classList.add("is-on"); }
        if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
      }, { passive: true });
      addEventListener("pointerover", (e) => {
        this.classList.toggle("is-open", !!e.target.closest?.(ACTION));
        this.classList.toggle("is-text", !!e.target.closest?.(TEXT));
      }, { passive: true });
      addEventListener("pointerdown", () => this.classList.add("is-down"), { passive: true });
      addEventListener("pointerup", () => this.classList.remove("is-down"), { passive: true });
      root.addEventListener("pointerleave", () => this.classList.remove("is-on"));
    }
  }

  // Soft light that follows the pointer across cards
  function initSpotlight() {
    const CARDS = ".why-card, .project-card, .stack-card, .tl-card, .deploy-card, .contact-card";
    let event = null;
    document.addEventListener("pointermove", (e) => {
      const queued = event;
      event = e;
      if (queued) return;
      requestAnimationFrame(() => {
        const card = event.target.closest?.(CARDS);
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - r.left}px`);
          card.style.setProperty("--my", `${event.clientY - r.top}px`);
        }
        event = null;
      });
    }, { passive: true });
  }

  customElements.define("stack-showcase", StackShowcase);
  customElements.define("tech-marquee", TechMarquee);
  customElements.define("stack-cards", StackCards);
  customElements.define("brace-cursor", BraceCursor);

  if (FINE_POINTER && !REDUCED) {
    document.body.appendChild(document.createElement("brace-cursor"));
    initSpotlight();
  }
})();
