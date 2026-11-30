const projects = [
  {title:"Topic Intelligence Studio",date:"NOV 2024",category:"FULL-STACK / NLP",description:"A React and FastAPI app that transforms submitted text into useful LDA and NMF topic models.",image:"https://images.unsplash.com/photo-1455390582262-044cdda4e01f?auto=format&fit=crop&w=1400&q=88",alt:"Notebook and writing tools on a desk",tags:["React","FastAPI","NLP","Docker"],live:"https://topic-modelling-rouge.vercel.app",code:"https://github.com/adilurr/Topic-modelling"},
  {title:"Object Detection API on AWS",date:"APR 2025",category:"CLOUD / COMPUTER VISION",description:"A Dockerized Python API deployed on ECS Fargate, provisioned with Terraform and supported by CI/CD monitoring.",image:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=88",alt:"Earth from space representing cloud infrastructure",tags:["Python","AWS","Terraform","Docker"],code:"https://github.com/adilurr"},
  {title:"Weed Identification",date:"JAN 2025",category:"MACHINE LEARNING / CV",description:"An OpenCV prototype combining image preprocessing and ML models to identify weeds in crop imagery.",image:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=88",alt:"Green crop rows across a farm",tags:["Python","OpenCV","ML"],code:"https://github.com/adilurr"}
];

const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M7 5h12v12"/></svg>';
const grid = document.querySelector('#project-grid');
if (grid) {
  grid.innerHTML = projects.map((p,i) => {
    const tags = p.tags.map(t => `<span>${t}</span>`).join('');
    const live = p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer">Live demo ${arrow}</a>` : '';
    return `<article class="project-card reveal" style="--i:${i}"><a class="project-image" href="${p.live||p.code}" target="_blank" rel="noreferrer" aria-label="View ${p.title}"><img src="${p.image}" alt="${p.alt}" width="1400" height="900" loading="lazy" decoding="async"><span class="project-index">0${i+1}</span><b>${arrow}</b></a><div class="project-content"><p>${p.category}</p><h3>${p.title}</h3><div class="project-description">${p.description}</div><div class="project-bottom"><div class="project-tags">${tags}</div><div class="project-links">${live}<a href="${p.code}" target="_blank" rel="noreferrer">Code ${arrow}</a></div></div></div></article>`;
  }).join('');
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
  img.closest('.project-image, .certificate-image, .about-image')?.classList.add('image-failed');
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
