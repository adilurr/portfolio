const projects = [
  {
    name: "Topic Intelligence Studio",
    kicker: "01 — TEXT, MEET CONTEXT",
    category: "FULL-STACK / NLP",
    description: "A little studio for big piles of text. Explore topics with LDA and NMF, powered by a React interface and a FastAPI NLP pipeline.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdda4e01f?auto=format&fit=crop&w=1200&q=85",
    alt: "Notebook and writing tools on a sunlit desk",
    tags: ["React", "FastAPI", "NLTK", "Docker"],
    demo: "https://topic-modelling-rouge.vercel.app",
    code: "https://github.com/adilurr/Topic-modelling",
    theme: "project-lilac",
    shape: "TOPIC\n01"
  },
  {
    name: "Object Detection API on AWS",
    kicker: "02 — EYES IN THE CLOUD",
    category: "CLOUD / COMPUTER VISION",
    description: "A containerized object-detection API with Rekognition at its core, deployed on ECS Fargate and supported by Terraform, CI/CD, and monitoring.",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1200&q=85",
    alt: "Drone surveying a landscape from above",
    tags: ["Python", "AWS", "Terraform", "Docker"],
    code: "https://github.com/adilurr",
    theme: "project-yellow",
    shape: "CLOUD\n02"
  },
  {
    name: "Weed Identification with Computer Vision",
    kicker: "03 — A BETTER KIND OF FIELD WORK",
    category: "MACHINE LEARNING / CV",
    description: "An OpenCV prototype for recognizing weeds in crop imagery, bringing image preprocessing and machine-learning models into one detection workflow.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    alt: "Green crop rows stretching across a farm field",
    tags: ["Python", "OpenCV", "ML"],
    code: "https://github.com/adilurr",
    theme: "project-mint",
    shape: "GROW\n03"
  }
];

const arrowIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const grid = document.querySelector("#project-grid");
if (grid) {
  grid.innerHTML = projects.map((project, index) => {
    const tags = project.tags.map((tag) => `<span>${tag}</span>`).join("");
    const demo = project.demo ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo ${arrowIcon}</a>` : "";
    return `<article class="project-card ${project.theme}" style="--card-order:${index}">
      <div class="project-picture"><img src="${project.image}" alt="${project.alt}" loading="lazy"><div class="picture-overlay" aria-hidden="true"><span>${project.shape.replace("\n", "<br>")}</span><b>${arrowIcon}</b></div><span class="project-kicker">${project.kicker}</span></div>
      <div class="project-info"><p class="project-category">${project.category}</p><h3>${project.name}</h3><p class="project-description">${project.description}</p><div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links">${demo}<a href="${project.code}" target="_blank" rel="noreferrer">Source ${arrowIcon}</a></div></div></div>
    </article>`;
  }).join("");
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    navLinks.classList.toggle("is-open", !open);
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }));
}

const progress = document.querySelector("#scroll-progress");
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-heading, .project-card, .about-copy, .about-stamp, .tool-cloud, .credentials-heading, .certificate-card, .other-certs").forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
} else {
  document.querySelectorAll(".section-heading, .project-card, .about-copy, .about-stamp, .tool-cloud, .credentials-heading, .certificate-card, .other-certs").forEach((item) => item.classList.add("is-visible"));
}

if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty("--mouse-x", `${x * 100}%`);
      card.style.setProperty("--mouse-y", `${y * 100}%`);
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
