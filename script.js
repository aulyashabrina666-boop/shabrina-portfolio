// =============================================================================
// Portfolio Data (Easily extend with new Power BI dashboards or GitHub repos!)
// =============================================================================
const SHOWCASE_ITEMS = [
  {
    id: "analytics-decision-systems",
    category: "analytics",
    categoryLabel: "DECISION INTELLIGENCE & DATA SYSTEMS",
    date: "SQL | Power BI | Big Data",
    title: "End-to-End Analytics, Relational DBMS & BI Architecture",
    summary:
      "Designing structured relational queries, KPI frameworks, and diagnostic Power BI reporting systems backed by Data Warehousing and Big Data foundations.",
    description:
      "Approaching Business Intelligence beyond surface-level charts by pairing relational schema design, complex SQL querying, and Data Warehousing concepts with structured KPI frameworks and visual storytelling in Power BI.",
    points: [
      "Structure relational data models and multi-table SQL queries to ensure consistent metric definitions across reporting layers.",
      "Design diagnostic KPI architectures and interactive views in Power BI tailored to business questions and anomaly investigation.",
      "Apply Big Data infrastructure and Data Security principles when working across high-volume or multi-source analytical datasets."
    ],
    tags: ["SQL", "Relational DBMS", "Power BI", "Data Warehousing", "Big Data", "KPI Architecture"],
    linkLabel: "Connect on LinkedIn",
    linkUrl: "https://www.linkedin.com/in/shabrinaaulyaningrum/"
  },
  {
    id: "statistical-predictive-modeling",
    category: "analytics",
    categoryLabel: "STATISTICAL & PREDICTIVE MODELING",
    date: "Python | ML | Time Series",
    title: "Statistical Inference, Time-Series Forecasting & Data Apps",
    summary:
      "Applying hypothesis testing, statistical modeling, Machine Learning, Time Series Analysis, and optimization in Python to build end-to-end analytical solutions.",
    description:
      "Grounded in Telkom University's Data Science core curriculum, combining quantitative modeling and software foundations to move from raw exploratory diagnostics to validated predictive models and usable data applications.",
    points: [
      "Conduct data cleaning, exploratory profiling, statistical inference, and hypothesis testing in Python.",
      "Build supervised/unsupervised Machine Learning workflows, Time Series forecasting models, and mathematical optimization analyses.",
      "Integrate analytical workflows into structured Data Science applications designed for clear stakeholder interpretation."
    ],
    tags: ["Python", "Statistical Inference", "Machine Learning", "Time Series Analysis", "Optimization", "Data Apps"],
    linkLabel: "View Resume (EN)",
    linkUrl: "CV_Shabrina_Aulya_Ningrum_EN.pdf"
  },
  {
    id: "techsight-2026",
    category: "leadership",
    categoryLabel: "TECH EVENT LEADERSHIP",
    date: "Jun 2026",
    title: "TECHSIGHT 2026 | VibeCoding AI Talk Show",
    summary:
      "Led the Event Division in designing and delivering a campus tech talk show exploring safe, effective, fundamentals-based AI-assisted coding.",
    description:
      "Served as Head of Event Division for TECHSIGHT 2026 at Telkom University, overseeing the talk show themed \"VibeCoding: Utilizing AI for Safe, Effective, and Fundamentals-Based Programming.\"",
    points: [
      "Conceptualized the talk show flow, session structure, and operational rundown.",
      "Coordinated across committee divisions to align technical preparation, scheduling, and stage execution.",
      "Supervised on-site operations to ensure a structured, engaging learning session for attendees."
    ],
    tags: ["Leadership", "Project Management", "Tech Events", "Cross-Team Coordination"],
    linkLabel: "View on LinkedIn",
    linkUrl: "https://www.linkedin.com/in/shabrinaaulyaningrum/"
  },
  {
    id: "stalking-podcast",
    category: "media",
    categoryLabel: "DIGITAL MEDIA & STORYTELLING",
    date: "May 2022 - Sep 2023",
    title: "STALKING (Smanti Talking) | Spotify Podcast & Media",
    summary:
      "Initiated and launched an official school podcast on Spotify while directing multi-platform digital publication across TikTok, Instagram, and YouTube.",
    description:
      "As Head of Publication Division for Broadcasting SMAN 3 Purwakarta, launched the STALKING podcast series and led consistent multi-channel content publishing.",
    points: [
      "Initiated, produced, and launched the STALKING (Smanti Talking) podcast on Spotify.",
      "Directed publication workflows and audience-focused storytelling across TikTok, Instagram, YouTube, and Spotify.",
      "Developed public communication and presentation habits that now support clear data storytelling."
    ],
    tags: ["Public Speaking", "Content Strategy", "Podcast Production", "Communication"],
    linkLabel: "View on LinkedIn",
    linkUrl: "https://www.linkedin.com/in/shabrinaaulyaningrum/"
  }
];

// =============================================================================
// Theme Toggle (Light / Dark)
// =============================================================================
const rootEl = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  localStorage.setItem("shabrina-theme", theme);
}

const savedTheme = localStorage.getItem("shabrina-theme");
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// =============================================================================
// Mobile Menu Toggle
// =============================================================================
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// =============================================================================
// Typewriter Effect in Hero
// =============================================================================
const roles = [
  "Data Analytics & Decision Intelligence",
  "Statistical Modeling, Time Series & ML",
  "SQL, Python & Power BI Systems",
  "Data Science & Analytical Applications"
];

const typewriterEl = document.getElementById("typewriter");
let roleIdx = 0;
let charIdx = roles[0].length;
let deleting = true;

function tickTypewriter() {
  const current = roles[roleIdx];
  if (deleting) {
    charIdx--;
    typewriterEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(tickTypewriter, 320);
      return;
    }
    setTimeout(tickTypewriter, 32);
  } else {
    charIdx++;
    typewriterEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(tickTypewriter, 2000);
      return;
    }
    setTimeout(tickTypewriter, 56);
  }
}
setTimeout(tickTypewriter, 2200);

// =============================================================================
// Hero Subtle Data-Node Constellation Canvas
// =============================================================================
const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let mouse = { x: null, y: null };

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.min(Math.floor((rect.width * rect.height) / 18000), 62);
  particles = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height,
    vx: (Math.random() - 0.5) * 0.42,
    vy: (Math.random() - 0.5) * 0.42,
    r: i % 6 === 0 ? 3 : 2,
    accent: i % 7 === 0
  }));
}

function drawNetwork() {
  const rect = canvas.getBoundingClientRect();
  const styles = getComputedStyle(rootEl);
  const lineCol = styles.getPropertyValue("--canvas-line").trim();
  const dotCol = styles.getPropertyValue("--canvas-dot").trim();
  const accentCol = styles.getPropertyValue("--canvas-accent").trim();

  ctx.clearRect(0, 0, rect.width, rect.height);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > rect.width) p.vx *= -1;
    if (p.y < 0 || p.y > rect.height) p.vy *= -1;

    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 145) {
        ctx.beginPath();
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 1;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
    }

    if (mouse.x !== null) {
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 160) {
        ctx.beginPath();
        ctx.strokeStyle = accentCol;
        ctx.lineWidth = 0.9;
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.fillStyle = p.accent ? accentCol : dotCol;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  requestAnimationFrame(drawNetwork);
}

window.addEventListener("resize", resizeCanvas);
document.querySelector(".hero").addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  mouse.x = e.clientX - rect.left;
  mouse.y = e.clientY - rect.top;
});
document.querySelector(".hero").addEventListener("mouseleave", () => {
  mouse.x = null;
  mouse.y = null;
});

resizeCanvas();
drawNetwork();

// =============================================================================
// Showcase Filtering, Search & Detail Modal
// =============================================================================
const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("projectSearch");
const filterTabs = document.querySelectorAll(".filter-tab");

let activeFilter = "all";
let searchQuery = "";

function renderShowcase() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = SHOWCASE_ITEMS.filter((item) => {
    const matchCategory = activeFilter === "all" || item.category === activeFilter;
    const haystack = `${item.title} ${item.summary} ${item.categoryLabel} ${item.tags.join(" ")}`.toLowerCase();
    const matchSearch = !q || haystack.includes(q);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    projectsGrid.innerHTML = `<div class="empty-state">No matching highlights found. Try another keyword or filter.</div>`;
    return;
  }

  projectsGrid.innerHTML = filtered
    .map((item) => {
      const visibleTags = item.tags.slice(0, 3);
      const extraCount = item.tags.length - visibleTags.length;
      const tagsHtml =
        visibleTags.map((t) => `<span class="pill">${t}</span>`).join("") +
        (extraCount > 0 ? `<span class="pill pill-neutral">+${extraCount} more</span>` : "");

      return `
        <article class="project-card" data-id="${item.id}" tabindex="0" role="button" aria-label="View details for ${item.title}">
          <div>
            <div class="project-top">
              <span class="project-badge">${item.categoryLabel}</span>
              <span class="project-date">${item.date}</span>
            </div>
            <h3>${item.title}</h3>
            <p class="project-summary">${item.summary}</p>
          </div>
          <div class="project-footer">
            <div class="pill-group">${tagsHtml}</div>
            <span class="project-more">Details &rarr;</span>
          </div>
        </article>
      `;
    })
    .join("");

  projectsGrid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeFilter = tab.dataset.filter;
    renderShowcase();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderShowcase();
});

renderShowcase();

// Modal logic
const modal = document.getElementById("detailModal");
const modalClose = document.getElementById("modalClose");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPoints = document.getElementById("modalPoints");
const modalTags = document.getElementById("modalTags");
const modalActions = document.getElementById("modalActions");

function openModal(id) {
  const item = SHOWCASE_ITEMS.find((x) => x.id === id);
  if (!item) return;

  modalCategory.textContent = `${item.categoryLabel} | ${item.date}`;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.description;
  modalPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");
  modalTags.innerHTML = item.tags.map((t) => `<span class="pill">${t}</span>`).join("");
  modalActions.innerHTML = item.linkUrl
    ? `<a href="${item.linkUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${item.linkLabel}</a>`
    : "";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// =============================================================================
// Copy Email + Toast
// =============================================================================
const toastEl = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn.addEventListener("click", async () => {
  const text = copyEmailBtn.dataset.copy;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Email copied to clipboard");
  } catch {
    showToast(text);
  }
});

// =============================================================================
// Netlify Form Friendly Submission Feedback
// =============================================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString()
    });
    if (res.ok) {
      formStatus.textContent = "Thank you! Your message has been sent.";
      contactForm.reset();
    } else {
      throw new Error("Fallback");
    }
  } catch {
    formStatus.textContent = "Opening email client or please email aulyashabrina666@gmail.com directly.";
  }
});

// =============================================================================
// Scroll Reveal, Scroll-Spy Nav & Scroll-to-Top Button
// =============================================================================
const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => observer.observe(el));

const scrollTopBtn = document.getElementById("scrollTopBtn");
const sections = document.querySelectorAll("main section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  scrollTopBtn.classList.toggle("visible", y > 420);

  let currentId = "";
  sections.forEach((sec) => {
    if (y >= sec.offsetTop - 140) {
      currentId = sec.id;
    }
  });
  navLinkEls.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();
