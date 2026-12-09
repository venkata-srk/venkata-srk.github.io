import projectsData from '../data/projects.json';
import critiquesData from '../data/critiques.json';

export function renderHome(container) {
  const featuredProjects = projectsData.filter(p => p.featured).slice(0, 3);
  const featuredCritique = critiquesData.find(
    critique => critique.id === 'amex-credit-balance-refund-authentication-workflow-gap'
  );

  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero relative py-8 text-left" id="hero">
      <div class="container relative z-[1] mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="animate-on-scroll max-w-[900px]">
          <h1 class="mb-4 font-body text-2xl font-normal text-ink">
            Hello, World! <span class="waving-hand inline-block origin-[70%_70%]">👋</span>
            <br> I'm Venkata Siva Rama Krishna
          </h1>
          <p class="hero-subtitle home-hero-subtitle mb-12 max-w-none text-left font-heading text-[2rem] leading-[1.3] text-ink max-[460px]:text-2xl">
            A versatile product owner and builder who works across Product, UX, Engineering, QA, and Business Strategy to deliver things that truly matter to users.
          </p>
          <!--<div class="role-rotator mb-6">
            <span class="static-text">Currently working as a Data Analyst at May Lane Inc</span>
          </div>-->
          <div class="hero-cta flex flex-wrap justify-start gap-4">
            <a href="/projects" class="btn btn-secondary inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-control bg-transparent text-ink hover:-translate-y-0.5 hover:border-brand hover:text-brand rounded-none">Explore My Work</a>
            <a href="/contact" class="btn btn-primary inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-[var(--color-accent-fill-border)] bg-brand-fill text-on-brand hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand rounded-none">Get in Touch</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="section py-6 max-[960px]:py-3 border-t border-line">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header animate-on-scroll mb-4 max-[960px]:mb-2">
          <h2 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Selected Work</h2>
          <p class="section-subtitle mb-4 text-lg leading-[1.8] text-subtle">A selection of projects that showcase different facets of my thinking.</p>
        </div>
        <div class="stagger-children home-work-grid grid grid-cols-3 gap-x-8 gap-y-6 max-[900px]:grid-cols-2 max-[768px]:grid-cols-1">
          ${featuredProjects.map(project => `
            <div class="card project-card animate-on-scroll border-t border-line py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand group flex min-w-0 flex-col">
              <span class="project-category mb-2 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)]">${project.category}</span>
              <h3 class="project-title mb-2 font-heading text-xl font-normal"><a href="/projects/${project.id}" class="project-title-link text-ink hover:text-brand hover:underline hover:underline-offset-4 focus-visible:text-brand focus-visible:underline">${project.title}</a></h3>
              <p class="project-desc mb-6 leading-[1.8] text-subtle">${project.description}</p>
            </div>
          `).join('')}
        </div>
        <div class="animate-on-scroll">
          <a href="/projects" class="btn btn-secondary inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-control bg-transparent text-ink hover:-translate-y-0.5 hover:border-brand hover:text-brand rounded-none">View All Projects →</a>
        </div>
      </div>
    </section>

    <!-- Critiques Spotlight -->
    <section class="section py-6 max-[960px]:py-3 border-t border-line">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header animate-on-scroll mb-6 text-left">
          <h2 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Critiques Spotlight</h2>
          <p class="section-subtitle mb-4 text-lg leading-[1.8] text-subtle m-0">I help products get better by spotting what others mostly miss.</p>
        </div>
        ${featuredCritique ? `
        <div class="stagger-children">
          <a href="/critiques/${featuredCritique.id}" class="critique-card-link group block text-inherit no-underline">
            <div class="card critique-card animate-on-scroll border-t border-line py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand flex h-full flex-col">
              <div class="critique-header mb-4 flex items-start justify-between gap-4">
                <div>
                  <span class="critique-website mb-1 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)]">${featuredCritique.website}</span>
                  <h3 class="critique-title font-heading text-lg font-normal leading-[1.2]">${featuredCritique.title}</h3>
                </div>
              </div>
              
              <div class="critique-meta mb-4 flex flex-wrap gap-2 text-xs text-subtle">
                <span><strong>Status:</strong> ${featuredCritique.status || 'Unknown'}</span>
                <span>·</span>
                <span><strong class="text-ink">Severity:</strong> ${featuredCritique.severity}</span>
              </div>

              <div class="critique-desc mb-4 leading-[1.8] text-subtle">
                <p>${featuredCritique.excerpt || featuredCritique.description}</p>
              </div>
              
              <div class="critique-read-more mt-4 text-sm font-medium text-brand group-hover:underline group-focus-visible:underline underline-offset-4">
                Read full critique →
              </div>
            </div>
          </a>
        </div>
        ` : ''}
        <div class="mt-2 animate-on-scroll">
          <a href="/critiques" class="btn btn-secondary inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-control bg-transparent text-ink hover:-translate-y-0.5 hover:border-brand hover:text-brand rounded-none">See All Critiques →</a>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="cta-banner home-cta-banner animate-on-scroll my-8 flex items-center justify-between gap-6 border border-line bg-panel px-8 py-16 text-left text-ink max-[460px]:flex-col max-[460px]:items-stretch max-[460px]:gap-4 max-[460px]:p-6">
          <div>
            <h2 class="mb-2 font-heading text-[2rem] font-normal max-[460px]:text-2xl">Have a challenge?</h2>
            <p class="mb-0 text-subtle">Let's solve it together.</p>
          </div>
          <a href="/contact" class="btn btn-primary inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-[var(--color-accent-fill-border)] bg-brand-fill text-on-brand hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand rounded-none">Get in Touch</a>
        </div>
      </div>
    </section>
  `;

  // Setup role rotator width
  setupRoleRotator();
}

function setupRoleRotator() {
  const rotator = document.getElementById('role-rotator');
  if (!rotator) return;

  const words = rotator.querySelectorAll('.word');
  let maxWidth = 0;

  // Temporarily make all words visible to measure
  words.forEach(word => {
    word.style.position = 'relative';
    word.style.opacity = '1';
    word.style.transform = 'none';
    const width = word.offsetWidth;
    if (width > maxWidth) maxWidth = width;
    word.style.position = '';
    word.style.opacity = '';
    word.style.transform = '';
  });

  rotator.style.width = maxWidth + 'px';
  rotator.style.display = 'inline-block';
}
