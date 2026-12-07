const projects = [
  {slug:"topic-intelligence",title:"Topic Intelligence Studio",date:"NOV 2024",category:"FULL-STACK / NLP",status:"Live",description:"A React and FastAPI app that turns submitted text into LDA and NMF topic models.",tags:["React","FastAPI","NLP","Docker"],live:"https://topic-modelling-rouge.vercel.app",code:"https://github.com/adilurr/Topic-modelling",
   problem:"Paste text, get LDA and NMF topics back without writing code. TODO: who it is for and what was hard.",
   approach:["React front end sends the text to a FastAPI backend.","The backend fits LDA and NMF topic models and returns the topics.","Packaged with Docker."],
   results:["TODO: add numbers, e.g. documents tested, response time, LDA vs NMF coherence."],next:["TODO: what you would improve with more time."]},
  {slug:"object-detection-api",title:"Object Detection API",date:"APR 2025",category:"CLOUD / COMPUTER VISION",status:"In progress",description:"A Dockerized Python API for object detection, designed for ECS Fargate with Terraform and CI/CD.",tags:["Python","AWS","Terraform","Docker"],code:"",
   problem:"TODO: what the API detects and who would call it.",
   approach:["Python API wrapping an object-detection model, packaged with Docker.","Target deployment: ECS Fargate provisioned with Terraform, with CI/CD. TODO: mark which parts are done."],
   results:["TODO: model used, inference latency, accuracy on a test set."],next:["TODO: what is left to build or deploy."]},
  {slug:"weed-identification",title:"Weed Identification",date:"JAN 2025",category:"MACHINE LEARNING / CV",status:"Prototype",description:"An OpenCV prototype combining image preprocessing and ML models to identify weeds in crop imagery.",tags:["Python","OpenCV","ML"],code:"",
   problem:"TODO: why weed identification matters and what the input images look like.",
   approach:["Image preprocessing with OpenCV.","ML models identify weeds in crop imagery. TODO: name the models and dataset."],
   results:["TODO: accuracy or precision on a held-out set."],next:["TODO: what you would improve."]}
];
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg>';
const todo = t => t.replace(/TODO:(.*)$/, '<span class="todo">TODO:$1</span>');
const list = a => `<ul>${a.map(x => `<li>${todo(x)}</li>`).join('')}</ul>`;
const linkBtns = p => `${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer">Live demo ${arrow}</a>` : ''}${p.code ? `<a href="${p.code}" target="_blank" rel="noreferrer">Code ${arrow}</a>` : '<span class="soon">Repo coming soon</span>'}`;
const shot = p => `<img src="assets/${p.slug}.png" alt="${p.title} screenshot" width="1400" height="900" loading="lazy" decoding="async">`;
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
    cs.innerHTML = `<p class="eyebrow">${p.category} · ${p.date} · ${p.status}</p><h1>${p.title}</h1><p class="case-lead">${p.description}</p><div class="project-links case-links">${linkBtns(p)}</div><figure class="case-shot" data-label="Add assets/${p.slug}.png">${shot(p)}</figure><div class="case-grid"><section><h2>Problem</h2><p>${todo(p.problem)}</p></section><section><h2>Approach</h2>${list(p.approach)}</section><section><h2>Results</h2>${list(p.results)}</section><section><h2>What I’d improve</h2>${list(p.next)}</section></div><div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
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
