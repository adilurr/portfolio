const projects = [
  {
    slug: "object-detection-api",
    title: "Vision Lab — Object Detection API",
    date: "DEC 2026",
    category: "FULL-STACK / COMPUTER VISION",
    status: "Live",
    description: "Full-stack CPU object detection web service using FastAPI, PyTorch/torchvision Faster R-CNN MobileNetV3, React, Prometheus/Grafana, and Terraform.",
    tags: ["FastAPI", "PyTorch", "React", "Docker", "Terraform"],
    live: "https://web-production-c8bcf00f.up.railway.app",
    code: "https://github.com/adilurr/vision-lab",
    image: "assets/object-detection-api.png",
    problem: "Serve interactive object detection over uploaded JPEG, PNG, and WebP images (up to 5 MB) on CPU-only infrastructure with bounding-box visualization, strict input/CORS validation, and request observability.",
    approach: [
      "FastAPI backend loads torchvision's fasterrcnn_mobilenet_v3_large_fpn once at startup via lifespan and exposes GET /health, POST /detect, and GET /metrics.",
      "React + Vite + Tailwind CSS frontend supports drag-and-drop, clipboard paste, confidence filtering, PNG export, JSON copy, and responsive HTML canvas overlays.",
      "Docker Compose wires the API with Prometheus scraping and a pre-provisioned Grafana dashboard; GitHub Actions runs pytest and builds/publishes the Docker image to GHCR.",
      "Terraform configuration in infra/ defines AWS ECR, ECS cluster, IAM execution role, security group, and Fargate service definitions (written as IaC)."
    ],
    results: [
      "6/6 pytest API and validation tests passing (0 failures).",
      "Measured CPU API latency over 50 runs after warm-up: 406.68 ms median (652.79 ms p95) on 128x128 PNG, 1441.25 ms median (2577.58 ms p95) on 800x533 cat.jpg, and 1369.27 ms median (1784.74 ms p95) on 800x483 street.jpg; 728.34 MB peak worker RSS.",
      "Frontend Vite production bundle (486 modules) builds in 6.68s and runs live on Railway alongside the API."
    ],
    next: [
      "Add async job queuing or ONNX Runtime / GPU acceleration to reduce p95 inference latency under concurrent traffic.",
      "Add ground-truth COCO validation scripts for automated precision, recall, and mAP evaluation.",
      "Mount persistent volumes for Prometheus and Grafana metrics retention."
    ]
  },
  {
    slug: "topic-intelligence",
    title: "Topic Intelligence Studio",
    date: "DEC 2026",
    category: "FULL-STACK / NLP",
    status: "Live",
    description: "A React 18 and FastAPI app that extracts LDA or NMF topics from pasted text or uploaded documents with sentence-level topic mapping and CSV/JSON export.",
    tags: ["React", "FastAPI", "Scikit-Learn", "NLP", "Docker"],
    live: "https://topic-modelling-rouge.vercel.app",
    code: "https://github.com/adilurr/Topic-modelling",
    image: "assets/topic-intelligence.png",
    problem: "Enable users to extract latent themes and per-sentence topic assignments from pasted text or uploaded documents across 7 file formats without writing Python scripts.",
    approach: [
      "React 18 and Vite front end with preset corpora, bigram toggles, topic-count heuristics (/suggest-topics), and interactive topic/segment views.",
      "FastAPI backend parses PDF, DOCX, CSV, TSV, JSON, Markdown, and plain text uploads, then fits scikit-learn LatentDirichletAllocation or NMF for 2 to 8 topics.",
      "Streams downloadable CSV summaries from FastAPI (/export-csv) and JSON exports directly in the browser.",
      "Containerized with Docker Compose and verified on every push in GitHub Actions (pytest + Vite build)."
    ],
    results: [
      "16/16 pytest API, file upload, validation, and CSV export tests passing.",
      "Measured POST /predict latency over 60 runs after warm-up: LDA median 30.29 ms (small, 685 chars), 80.47 ms (medium, 2,876 chars), 627.99 ms (large, 28,769 chars); NMF median 4.72 ms (small), 21.32 ms (medium), 38.44 ms (large); 148.43 MB peak worker RSS.",
      "Frontend Vite production bundle (1,809 modules) builds in 5.32s and is deployed live on Vercel."
    ],
    next: [
      "Move large-document topic modeling to background workers so concurrent high-volume requests do not block.",
      "Restrict CORS origins for production deployments and improve topic labeling beyond the top n-gram."
    ]
  },
  {
    slug: "titanic-survival-prediction",
    title: "Titanic Survival Prediction",
    date: "DEC 2026",
    category: "ML SERVICE / TABULAR",
    status: "Live",
    description: "Deployable FastAPI + scikit-learn LogisticRegression service with a 1912 passenger manifest UI, reproducible training script, Docker image, GHCR package, and v1.0.0 release.",
    tags: ["FastAPI", "Scikit-Learn", "Pandas", "Docker", "Railway"],
    live: "https://titanic-api-production-cdc93e3a.up.railway.app",
    code: "https://github.com/adilurr/Titanic_Survival_Prediction",
    image: "assets/titanic-survival-prediction.svg",
    problem: "Convert an exploratory Colab notebook into a reproducible, validated, containerized ML web service predicting passenger survival from manifest attributes (Pclass, Sex, Age, SibSp, Parch, Fare, Embarked).",
    approach: [
      "Replaced ad-hoc notebook preprocessing with a deterministic scikit-learn Pipeline (SimpleImputer, StandardScaler, OneHotEncoder, LogisticRegression max_iter=1000) in train.py.",
      "Built a FastAPI service (/health, /model-info, /predict, /docs) with Pydantic validation supporting both canonical strings and legacy integer encodings, paired with a 1912 maritime ledger web UI.",
      "Packaged with pyproject.toml, Dockerfile, and GitHub Actions CI that trains, tests, builds Python sdist/wheel, publishes Docker images to GHCR, and creates tagged GitHub Releases."
    ],
    results: [
      "Evaluated on the 891-row Titanic dataset (712 train / 179 test): 80.45% test accuracy, 0.7931 precision, 0.6667 recall, 0.7244 F1, 0.8437 ROC-AUC, and 79.35% +/- 1.72% 5-fold stratified CV accuracy.",
      "6/6 pytest API and pipeline tests passing; Python wheel/sdist, GHCR package (ghcr.io/adilurr/titanic_survival_prediction:1.0.0), and GitHub Release v1.0.0 published.",
      "Deployed live on Railway with verified /health and /predict endpoints."
    ],
    next: [
      "Benchmark gradient-boosted tree models (HistGradientBoosting / XGBoost) with engineered family-size and title features.",
      "Add batch CSV scoring and Prometheus request latency metrics."
    ]
  },
  {
    slug: "weed-identification",
    title: "Autonomous Weed Collection",
    date: "DEC 2026",
    category: "COMPUTER VISION / ROBOTICS",
    status: "Live",
    description: "Agricultural computer vision web app & FastAPI UAV Ground Control pipeline detecting crop rows vs. weeds, projecting GPS targets, and planning robotic collection paths.",
    tags: ["OpenCV", "FastAPI", "YOLOv8", "Netlify"],
    live: "https://autonomous-weed-collection.netlify.app",
    code: "https://github.com/adilurr/Autonomous-Weed-Collection-using-Drones-and-Robotics",
    image: "assets/weed-identification.svg",
    problem: "Manual weed removal in agricultural fields is labor-intensive and chemical herbicides harm crops; automated drone vision is needed to detect and localize weeds relative to crops for precision robotics.",
    approach: [
      "Built a dual-engine detector (default Excess Green ExG-CV + optional YOLOv8m weights via YOLO_MODEL_PATH) paired with UAV telemetry GPS projection and nearest-neighbor rover tour planning.",
      "Added a client-side browser ExG-CV engine so the Ground Control UI runs live on Netlify with zero cold start, alongside a FastAPI + Docker service and train.py for WeedCrop GPU fine-tuning.",
      "Documented the UAV capture, weed localization, and robotic actuation architecture in Research_Paper.pdf."
    ],
    results: [
      "4/4 pytest API, projection, and validation tests passing; 100% crop/weed count match across 3 sample UAV scenes in 16-20 ms.",
      "Deployed live on Netlify with interactive canvas bounding-box overlays, rover pathing, and JSON waypoint export."
    ],
    next: [
      "Run full 30-epoch GPU training on WeedCrop, export best.pt/ONNX weights, and benchmark held-out mAP@0.5, precision, and recall.",
      "Deploy quantized YOLOv8n/ONNX inference onto an edge companion computer with GPS/ROS waypoint handoff."
    ]
  }
];
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg>';
const todo = t => t.replace(/TODO:(.*)$/, '<span class="todo">TODO:$1</span>');
const list = a => `<ul>${a.map(x => `<li>${todo(x)}</li>`).join('')}</ul>`;
const linkBtns = p => `${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer">Live demo ${arrow}</a>` : ''}${p.code ? `<a href="${p.code}" target="_blank" rel="noreferrer">Code ${arrow}</a>` : '<span class="soon">Repo coming soon</span>'}`;
const shot = p => `<img src="${p.image || `assets/${p.slug}.png`}" alt="${p.title} screenshot" width="1400" height="900" loading="lazy" decoding="async">`;
const grid = document.querySelector('#project-grid');
if (grid) {
  grid.innerHTML = projects.map((p,i) => {
    const tags = p.tags.map(t => `<span>${t}</span>`).join('');
    return `<article class="project-card reveal" style="--i:${i}"><a class="project-image" data-label="${p.title}" href="project.html?p=${p.slug}" aria-label="Case study: ${p.title}">${shot(p)}<span class="project-index">0${i+1}</span><b>${arrow}</b></a><div class="project-content"><p>${p.category} · ${p.status}</p><h3>${p.title}</h3><div class="project-description">${p.description}</div><div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links"><a href="project.html?p=${p.slug}">Case study ${arrow}</a>${linkBtns(p)}</div></div></div></article>`;
  }).join('');
}
const cs = document.querySelector('#case');
if (cs) {
  const p = projects.find(x => x.slug === new URLSearchParams(location.search).get('p'));
  if (!p) cs.innerHTML = '<p>Project not found. <a href="index.html#work">Back to work</a></p>';
  else {
    document.title = `${p.title} — Adilur Rahman`;
    cs.innerHTML = `<p class="eyebrow">${p.category} · ${p.date} · ${p.status}</p><h1>${p.title}</h1><p class="case-lead">${p.description}</p><div class="project-links case-links">${linkBtns(p)}</div><figure class="case-shot" data-label="${p.title}">${shot(p)}</figure><div class="case-grid"><section><h2>Problem</h2><p>${todo(p.problem)}</p></section><section><h2>Approach</h2>${list(p.approach)}</section><section><h2>Results</h2>${list(p.results)}</section><section><h2>What I’d improve</h2>${list(p.next)}</section></div><div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
  }
}

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    links.classList.toggle('is-open', !open);
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open menu');
  }));
}

const progress = document.querySelector('#progress');
const updateProgress = () => {
  const range = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${range > 0 ? scrollY / range : 0})`;
};
addEventListener('scroll', updateProgress, {passive:true}); updateProgress();

document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
  img.closest('.project-image, .certificate-image, .case-shot')?.classList.add('image-failed');
  img.style.display = 'none';
}, {once:true}));

const reveals = document.querySelectorAll('.section-heading,.project-card,.about-grid,.toolkit-heading,.pill-cloud,.credentials-heading,.certificate,.credential-list');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  reveals.forEach(el => el.classList.add('is-visible'));
} else if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
  }), {threshold:.12});
  reveals.forEach(el => { el.classList.add('reveal'); io.observe(el); });
} else reveals.forEach(el => el.classList.add('is-visible'));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${visible.target.id}`));
  }, {rootMargin:'-25% 0px -65%',threshold:[.05,.2,.5]});
  sections.forEach(section => navObserver.observe(section));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
