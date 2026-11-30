const projects = [
  {
    name: "Topic Intelligence Studio",
    kicker: "01 — TEXT, MEET CONTEXT",
    category: "FULL-STACK / NLP",
    description: "A little studio for big piles of text. Explore topics with LDA and NMF, powered by a React interface and a FastAPI NLP pipeline.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center 48%",
    alt: "Developer working at a laptop in a bright workspace",
    tags: ["React", "FastAPI", "NLTK", "Docker"],
    demo: "https://topic-modelling-rouge.vercel.app",
    code: "https://github.com/adilurr/Topic-modelling",
    theme: "project-lilac"
  },
  {
    name: "Object Detection API on AWS",
    kicker: "02 — EYES IN THE CLOUD",
    category: "CLOUD / COMPUTER VISION",
    description: "A containerized object-detection API with Rekognition at its core, deployed on ECS Fargate and supported by Terraform, CI/CD, and monitoring.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center 50%",
    alt: "Earth at night with connected lights, representing cloud infrastructure",
    tags: ["Python", "AWS", "Terraform", "Docker"],
    code: "https://github.com/adilurr",
    theme: "project-yellow"
  },
  {
    name: "Weed Identification with Computer Vision",
    kicker: "03 — A BETTER KIND OF FIELD WORK",
    category: "MACHINE LEARNING / CV",
    description: "An OpenCV prototype for recognizing weeds in crop imagery, bringing image preprocessing and machine-learning models into one detection workflow.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
    imagePosition: "center 55%",
    alt: "Aerial view of green crop rows across a farm field",
    tags: ["Python", "OpenCV", "ML"],
    code: "https://github.com/adilurr",
    theme: "project-mint"
  }
];

const imagePolish = document.createElement("style");
imagePolish.textContent = `
  .project-picture { position: relative; height: clamp(230px, 28vw, 330px); margin: 14px 14px 0; overflow: hidden; border-radius: 18px; background: #e8e5dc; isolation: isolate; }
  .project-picture::after { position: absolute; inset: 45% 0 0; z-index: 0; background: linear-gradient(transparent, rgba(23,24,22,.24)); content: ""; pointer-events: none; }
  .project-picture > img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: var(--image-position, center); filter: none; transform: scale(1.001); transition: transform .65s cubic-bezier(.2,.8,.2,1); }
  .project-card:hover .project-picture > img { transform: scale(1.045); }
  .project-kicker { z-index: 1; border-radius: 999px; }
  .picture-arrow { z-index: 1; }
  .project-card { border-radius: 24px; }
  .project-card.image-failed .project-picture { background: linear-gradient(135deg, #d4cbff, #d9ff55); }
  .hero-portrait, .about-portrait > img { object-fit: cover; object-position: center 25%; }
  @media (max-width: 650px) { .project-picture { height: 245px; margin: 10px 10px 0; border-radius: 15px; } }
`;
document.head.append(imagePolish);

const arrowIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const grid = document.querySelector("#project-grid");
if (grid) {
  grid.innerHTML = projects.map((project, index) => {
    const tags = project.tags.map((tag) => `<span>${tag}</span>`).join("");
    const demo = project.demo ? `<a href="${project.demo}" target="_blank" rel="noreferrer">Live demo ${arrowIcon}</a>` : "";
    return `<article class="project-card ${project.theme}" style="--card-order:${index};--image-position:${project.imagePosition}">
      <div class="project-picture"><img src="${project.image}" alt="${project.alt}" loading="lazy" decoding="async"><span class="project-kicker">${project.kicker}</span><b class="picture-arrow">${arrowIcon}</b></div>
      <div class="project-info"><p class="project-category">${project.category}</p><h3>${project.name}</h3><p class="project-description">${project.description}</p><div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links">${demo}<a href="${project.code}" target="_blank" rel="noreferrer">Source ${arrowIcon}</a></div></div></div>
    </article>`;
  }).join("");

  grid.querySelectorAll(".project-picture img").forEach((image) => {
    image.addEventListener("error", () => image.closest(".project-card")?.classList.add("image-failed"), { once: true });
  });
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

const revealSelectors = ".section-heading,.project-card,.about-copy,.about-portrait,.tool-cloud,.credentials-heading,.certificate-card,.other-certs";
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(revealSelectors).forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
} else {
  document.querySelectorAll(revealSelectors).forEach((item) => item.classList.add("is-visible"));
}

if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--mouse-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
