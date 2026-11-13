import projectsData from '../data/projects.json';

export function renderProjects(container) {
  const categories = ['All', ...new Set(projectsData.map(p => p.category))];

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header animate-on-scroll mb-4 max-[960px]:mb-2">
          <h1 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Projects</h1>
          <p class="text-lg">From full-stack apps & AI to product strategy & operations — a showcase of versatile work.</p>
          <p class="mb-4 leading-[1.8] text-subtle"><u>Note:</u>&nbsp The followwing works are independently developed personal initiatives, not associated with any employment or client engagements.</p>
          <div class="filter-bar mb-8 flex flex-wrap justify-center gap-2" id="project-filters" role="group" aria-label="Filter projects by category">
            ${categories.map((cat, i) => `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''} cursor-pointer border border-control bg-panel px-5 py-2 text-sm font-medium text-subtle transition-colors duration-150 hover:bg-[var(--color-tag-bg)] hover:text-ink aria-pressed:border-[var(--color-accent-fill-border)] aria-pressed:bg-brand-fill aria-pressed:text-on-brand aria-pressed:shadow-[inset_0_-3px_0_var(--color-on-accent)]" data-filter="${cat}" aria-pressed="${i === 0}">${cat}</button>`).join('')}
          </div>
        </div>

        <div class="stagger-children grid grid-cols-2 gap-x-8 gap-y-6 max-[768px]:grid-cols-1" id="project-grid">
          ${projectsData.map(project => renderProjectCard(project)).join('')}
        </div>
      </div>
    </section>
  `;

  // Setup filters
  setupProjectFilters();
}

export function renderProjectDetail(container, projectId) {
  const project = projectsData.find(item => item.id === projectId);

  if (!project) {
    container.innerHTML = `
      <section class="section py-6 max-[960px]:py-3">
        <div class="container text-center mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
          <h1 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Project not found</h1>
          <p class="text-muted mt-1">The project you're looking for doesn't exist.</p>
          <a href="/projects" class="btn btn-primary mt-2 inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-[var(--color-accent-fill-border)] bg-brand-fill text-on-brand hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand">Back to Projects</a>
        </div>
      </section>
    `;
    return;
  }

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <article class="project-detail mx-auto max-w-[800px]">
          <a href="/projects" class="blog-back-btn animate-on-scroll mb-6 inline-flex items-center gap-2 font-medium text-brand hover:gap-4 hover:text-[var(--color-accent-hover)]">← Back to Projects</a>
          <header class="animate-on-scroll">
            <span class="project-category mb-2 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)]">${project.category}</span>
            <h1 class="blog-article-title mb-4 font-heading text-[2rem] font-normal leading-[1.2] tracking-[-1px] text-ink">${project.title}</h1>
            <p class="project-detail-lead text-lg leading-[1.8] text-ink">${project.description}</p>
          </header>

          <div class="project-detail-section animate-on-scroll mt-8 border-t border-line pt-6">
            <h2>Explore the project</h2>
            <div class="project-detail-links flex flex-wrap gap-2">${renderProjectResources(project)}</div>
          </div>

          ${project.overview?.length ? `
            <div class="project-detail-section animate-on-scroll mt-8 border-t border-line pt-6">
              <h2>Overview</h2>
              ${project.overview.map(paragraph => `<p>${paragraph}</p>`).join('')}
            </div>
          ` : ''}

          ${project.highlights?.length ? `
            <div class="project-detail-section animate-on-scroll mt-8 border-t border-line pt-6">
              <h2>Highlights</h2>
              <ul>${project.highlights.map(highlight => `<li>${highlight}</li>`).join('')}</ul>
            </div>
          ` : ''}

        </article>
      </div>
    </section>
  `;
}

function renderProjectCard(project) {
  return `
    <div class="card project-card animate-on-scroll border-t border-line py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand group flex min-w-0 flex-col" data-category="${project.category}">
      <span class="project-category mb-2 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)]">${project.category}</span>
      <h3 class="project-title mb-2 font-heading text-xl font-normal"><a href="/projects/${project.id}" class="project-title-link text-ink hover:text-brand hover:underline hover:underline-offset-4 focus-visible:text-brand focus-visible:underline">${project.title}</a></h3>
      <p class="project-desc mb-6 leading-[1.8] text-subtle">${project.description}</p>
      <div class="project-links mt-auto flex flex-wrap gap-2">
        ${renderProjectResources(project, true)}
      </div>
    </div>
  `;
}

function renderProjectResources(project, small = false) {
  const size = small ? ' btn-sm px-[18px]! py-2! text-xs!' : '';
  return [
    project.liveUrl ? `<a href="${project.liveUrl}" class="btn${size} btn-primary inline-flex items-center gap-2 border border-[var(--color-accent-fill-border)] bg-brand-fill px-7 py-3 text-sm font-semibold text-on-brand no-underline transition-all duration-150 hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand" target="_blank" rel="noopener noreferrer">Live Demo</a>` : '',
    project.modelUrl ? `<a href="${project.modelUrl}" class="btn${size} btn-primary inline-flex items-center gap-2 border border-[var(--color-accent-fill-border)] bg-brand-fill px-7 py-3 text-sm font-semibold text-on-brand no-underline transition-all duration-150 hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand" target="_blank" rel="noopener noreferrer">Hugging Face</a>` : '',
    project.githubUrl ? `<a href="${project.githubUrl}" class="btn${size} btn-secondary inline-flex items-center gap-2 border border-control bg-transparent px-7 py-3 text-sm font-semibold text-ink no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-brand hover:text-brand" target="_blank" rel="noopener noreferrer">GitHub</a>` : '',
    project.caseStudyUrl ? `<a href="${project.caseStudyUrl}" class="btn${size} btn-secondary inline-flex items-center gap-2 border border-control bg-transparent px-7 py-3 text-sm font-semibold text-ink no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-brand hover:text-brand" target="_blank" rel="noopener noreferrer">Case Study</a>` : '',
    project.discussionUrl ? `<a href="${project.discussionUrl}" class="btn${size} btn-secondary inline-flex items-center gap-2 border border-control bg-transparent px-7 py-3 text-sm font-semibold text-ink no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-brand hover:text-brand" target="_blank" rel="noopener noreferrer">Reddit Discussion</a>` : '',
    project.prdUrl ? `<a href="${project.prdUrl}" class="btn${size} btn-secondary inline-flex items-center gap-2 border border-control bg-transparent px-7 py-3 text-sm font-semibold text-ink no-underline transition-all duration-150 hover:-translate-y-0.5 hover:border-brand hover:text-brand" target="_blank" rel="noopener noreferrer">PRD</a>` : '',
  ].filter(Boolean).join('');
}

function setupProjectFilters() {
  const filterBar = document.getElementById('project-filters');
  const grid = document.getElementById('project-grid');
  if (!filterBar || !grid) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // Update active state
    filterBar.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    const filter = btn.dataset.filter;
    const cards = grid.querySelectorAll('.project-card');

    cards.forEach(card => {
      if (filter === 'All' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}
