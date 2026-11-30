const projects = [
  {
    name: "Topic Intelligence Studio",
    date: "NOV 2024",
    category: "FULL-STACK · NLP",
    description: "A React and FastAPI app that runs LDA and NMF topic models on submitted text, returning topics and their most relevant words. Includes tokenization, stop-word filtering, and lemmatization.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdda4e01f?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Notebook and writing tools on a desk",
    tags: ["React", "FastAPI", "NLP", "Docker"],
    url: "https://topic-modelling-rouge.vercel.app",
    source: "https://github.com/adilurr/Topic-modelling"
  },
  {
    name: "Object Detection API on AWS",
    date: "APR 2025",
    category: "CLOUD · COMPUTER VISION",
    description: "A Dockerized Python object-detection API using AWS Rekognition, deployed on ECS Fargate. Infrastructure is provisioned with Terraform, with CI/CD and monitoring included.",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Drone flying above a landscape",
    tags: ["Python", "AWS", "Docker", "Terraform"],
    source: "https://github.com/adilurr"
  },
  {
    name: "Weed Identification with Computer Vision",
    date: "JAN 2025",
    category: "MACHINE LEARNING · CV",
    description: "A Python and OpenCV prototype for weed identification, combining image preprocessing with machine-learning models in the detection workflow.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",
    imageAlt: "Green crop rows across a farm field",
    tags: ["Python", "OpenCV", "Computer Vision"],
    source: "https://github.com/adilurr"
  }
];

const grid = document.querySelector("#project-grid");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (grid) {
  grid.innerHTML = projects.map((project, index) => {
    const tags = project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("");
    const source = project.source ? `<a class="project-link" href="${project.source}" target="_blank" rel="noreferrer">Code ↗</a>` : "";
    const live = project.url ? `<a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">Live demo ↗</a>` : "";
    return `<article class="project-card">
      <a class="project-image" href="${project.url || project.source}" target="_blank" rel="noreferrer" aria-label="View ${project.name}"><img src="${project.image}" alt="${project.imageAlt}" loading="lazy"><span class="image-index">0${index + 1}</span></a>
      <div class="project-content"><div class="project-topline"><span class="project-category">${project.category}</span><span class="project-date">${project.date}</span></div>
      <h3>${project.name}</h3><p>${project.description}</p>
      <div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links">${live}${source}</div></div></div>
    </article>`;
  }).join("");
}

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

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
