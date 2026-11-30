const projects = [
  { name: "Topic Intelligence Studio", date: "NOV 2024", category: "FULL-STACK · NLP", description: "A React and FastAPI app that runs LDA and NMF topic models on submitted text, returning topics and their most relevant words. Includes tokenization, stop-word filtering, and lemmatization.", image: "https://images.unsplash.com/photo-1455390582262-044cdda4e01f?auto=format&fit=crop&w=1100&q=85", imageAlt: "Notebook and writing tools on a desk", tags: ["React", "FastAPI", "NLP", "Docker"], url: "https://topic-modelling-rouge.vercel.app", source: "https://github.com/adilurr/Topic-modelling" },
  { name: "Object Detection API on AWS", date: "APR 2025", category: "CLOUD · COMPUTER VISION", description: "A Dockerized Python object-detection API using AWS Rekognition, deployed on ECS Fargate. Infrastructure is provisioned with Terraform, with CI/CD and monitoring included.", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1100&q=85", imageAlt: "Drone flying above a landscape", tags: ["Python", "AWS", "Docker", "Terraform"], source: "https://github.com/adilurr" },
  { name: "Weed Identification with Computer Vision", date: "JAN 2025", category: "MACHINE LEARNING · CV", description: "A Python and OpenCV prototype for weed identification, combining image preprocessing with machine-learning models in the detection workflow.", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85", imageAlt: "Green crop rows across a farm field", tags: ["Python", "OpenCV", "Computer Vision"], source: "https://github.com/adilurr" }
];

const icons = {
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>', code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 11 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14Z"/>',
  cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18.5 7H17a6 6 0 0 0-11.6 1.8A4 4 0 0 0 6 17h13"/>',
  brain: '<path d="M12 18V5a3 3 0 0 0-5.8-1A3.5 3.5 0 0 0 4 10a3 3 0 0 0 1 5.8A3.5 3.5 0 0 0 12 18Zm0-13a3 3 0 0 1 5.8-1A3.5 3.5 0 0 1 20 10a3 3 0 0 1-1 5.8A3.5 3.5 0 0 1 12 18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
  chart: '<path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7.2a5.6 5.6 0 0 0-1.5-3.9 5.2 5.2 0 0 0-.1-3.9s-1.2-.4-4 1.5a13.7 13.7 0 0 0-7.2 0C5.2.1 4 .5 4 .5a5.2 5.2 0 0 0-.1 3.9 5.6 5.6 0 0 0-1.5 3.9c0 5.6 3.5 6.8 6.8 7.2a3.4 3.4 0 0 0-1 2.6V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>'
};
function icon(name, className = "inline-icon") {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`;
}

const grid = document.querySelector("#project-grid");
if (grid) {
  grid.innerHTML = projects.map((project, index) => {
    const tags = project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("");
    const source = project.source ? `<a class="project-link" href="${project.source}" target="_blank" rel="noreferrer">${icon("code")} Code</a>` : "";
    const live = project.url ? `<a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">${icon("arrow")} Live demo</a>` : "";
    return `<article class="project-card reveal" style="--reveal-delay:${index * 100}ms"><a class="project-image" href="${project.url || project.source}" target="_blank" rel="noreferrer" aria-label="View ${project.name}"><img src="${project.image}" alt="${project.imageAlt}" loading="lazy"><span class="image-index">0${index + 1}</span><span class="image-open">${icon("arrow")}</span></a><div class="project-content"><div class="project-topline"><span class="project-category">${project.category}</span><span class="project-date">${project.date}</span></div><h3>${project.name}</h3><p>${project.description}</p><div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links">${live}${source}</div></div></div></article>`;
  }).join("");
}

// Add consistent inline SVGs to the existing navigation and contact links.
document.querySelectorAll('.nav-contact').forEach((el) => { el.insertAdjacentHTML("afterbegin", icon("mail")); });
document.querySelectorAll('.hero-actions .text-link').forEach((el) => {
  const label = el.textContent.toLowerCase();
  el.insertAdjacentHTML("afterbegin", icon(label.includes("linkedin") ? "linkedin" : "github"));
});
document.querySelectorAll('.contact-socials a').forEach((el) => {
  const label = el.textContent.toLowerCase();
  el.insertAdjacentHTML("afterbegin", icon(label.includes("linkedin") ? "linkedin" : "github"));
});
document.querySelectorAll('.stack-row h3').forEach((heading) => {
  const label = heading.textContent.toLowerCase();
  const name = label.includes("language") ? "code" : label.includes("web") ? "globe" : label.includes("cloud") ? "cloud" : label.includes("observ") ? "chart" : "brain";
  heading.insertAdjacentHTML("afterbegin", icon(name));
});
document.querySelectorAll('.cert-text .cert-icon').forEach((badge, index) => {
  badge.innerHTML = icon(index === 0 ? "spark" : "code", "badge-svg");
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    navLinks.classList.toggle("is-open", !expanded);
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
}

// Reveal content as it enters view, while keeping a no-JS/reduced-motion fallback.
const revealItems = document.querySelectorAll('.section-label, .intro-grid, .education-meta, .cert-card, .problem-solving');
revealItems.forEach((item) => item.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
}

// Gentle pointer movement on the hero image and a soft spotlight on project cards.
const heroImage = document.querySelector('.hero-visual > img');
if (heroImage && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelector('.hero-visual').addEventListener('pointermove', (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroImage.style.transform = `scale(1.04) translate(${x * -9}px, ${y * -9}px)`;
  });
  document.querySelector('.hero-visual').addEventListener('pointerleave', () => { heroImage.style.transform = ""; });
}
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  });
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
