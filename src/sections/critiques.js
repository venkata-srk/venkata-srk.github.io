import critiquesData from '../data/critiques.json';

export function renderCritiques(container) {
  const categories = ['All', ...new Set(critiquesData.map(c => c.category))];

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header animate-on-scroll mb-4 max-[960px]:mb-2">
          <h1 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Critiques</h1>
          <p class="section-subtitle mb-4 text-lg leading-[1.8] text-subtle">I help products get better by spotting what others mostly miss. Real issues found on well-known platforms & apps, with actionable suggestions.</p>
          <div class="filter-bar mb-8 flex flex-wrap justify-center gap-2" id="critique-filters" role="group" aria-label="Filter critiques by category">
            ${categories.map((type, i) => `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''} cursor-pointer border border-control bg-panel px-5 py-2 text-sm font-medium text-subtle transition-colors duration-150 hover:bg-[var(--color-tag-bg)] hover:text-ink aria-pressed:border-[var(--color-accent-fill-border)] aria-pressed:bg-brand-fill aria-pressed:text-on-brand aria-pressed:shadow-[inset_0_-3px_0_var(--color-on-accent)]" data-filter="${type}" aria-pressed="${i === 0}">${type}</button>`).join('')}
          </div>
        </div>

        <div class="stagger-children grid grid-cols-2 gap-x-8 gap-y-6 max-[768px]:grid-cols-1" id="critique-grid">
          ${critiquesData.map(critique => renderCritiqueCard(critique)).join('')}
        </div>
      </div>
    </section>
  `;

  // Setup filters
  setupCritiqueFilters();
}

export function renderCritiqueArticle(container, articleId) {
  const critique = critiquesData.find(c => c.id === articleId);

  if (!critique) {
    container.innerHTML = `
      <section class="section py-6 max-[960px]:py-3">
        <div class="container text-center mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
          <h2>Critique not found</h2>
          <p class="text-muted mt-1">The critique you're looking for doesn't exist.</p>
          <a href="/critiques" class="btn btn-primary mt-2 inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-[var(--color-accent-fill-border)] bg-brand-fill text-on-brand hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand">Back to Critiques</a>
        </div>
      </section>
    `;
    return;
  }

  const evidenceImage = critique.image
    ? `${import.meta.env.BASE_URL}${critique.image.replace(/^\/+/, '')}`
    : null;

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="blog-article mx-auto max-w-[800px]">
          <a href="/critiques" class="blog-back-btn animate-on-scroll mb-6 inline-flex items-center gap-2 font-medium text-brand hover:gap-4 hover:text-[var(--color-accent-hover)] inline-block">← Back to Critiques</a>
          <div class="animate-on-scroll">
            <span class="critique-website mb-1 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)] text-sm">${critique.website}</span>
            <h1 class="blog-article-title mb-4 font-heading text-[2rem] font-normal leading-[1.2] tracking-[-1px] text-ink mt-1">${critique.title}</h1>
            
            <dl class="critique-article-meta mb-6 grid grid-cols-2 gap-6 border border-control border-l-4 border-l-brand bg-[var(--color-tag-bg)] p-6 text-ink max-[600px]:grid-cols-1">
              <div><dt>Category</dt><dd>${critique.category}</dd></div>
              <div><dt>Reported On</dt><dd>${critique.reportedOn || critique.date}</dd></div>
              <div><dt>Status</dt><dd>${critique.status || 'Unknown'}</dd></div>
              <div><dt>Discoverer Role</dt><dd>${critique.discovererRole || 'Independent'}</dd></div>
              <div><dt>Severity</dt><dd><span class="tag tag-severity-${critique.severity.toLowerCase()} inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle">${critique.severity}</span></dd></div>
            </dl>

            ${evidenceImage ? `
              <figure class="critique-evidence">
                <img src="${evidenceImage}" alt="${critique.imageAlt || ''}" loading="lazy">
                ${critique.imageCaption ? `<figcaption>${critique.imageCaption}</figcaption>` : ''}
              </figure>
            ` : ''}

            <div class="critique-desc mb-4 leading-[1.8] text-subtle mb-8">
              ${critique.description}
            </div>

            ${critique.impact ? `<div class="critique-impact"><h4>Impact</h4><p>${critique.impact}</p></div>` : ''}

            ${critique.suggestion ? `
            <div class="critique-suggestion mb-6 border-l-[3px] border-l-ink bg-panel-hover p-4">
              <h4 class="mb-2 text-ink">Actionable Suggestion</h4>
              <p class="m-0 leading-[1.8]">${critique.suggestion}</p>
            </div>
            ` : ''}

            <div class="critique-tags">
              ${critique.tags.map(tag => `<span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle">${tag}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCritiqueCard(critique) {
  return `
    <a href="/critiques/${critique.id}" class="critique-card-link group block text-inherit no-underline" data-category="${critique.category}">
      <div class="card critique-card animate-on-scroll border-t border-line py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand flex h-full flex-col">
        <div class="critique-header mb-4 flex items-start justify-between gap-4">
          <div>
            <span class="critique-website mb-1 text-xs font-semibold uppercase tracking-[1px] text-[var(--color-accent-alt)]">${critique.website}</span>
            <h3 class="critique-title font-heading text-lg font-normal leading-[1.2]">${critique.title}</h3>
          </div>
        </div>
        
        <div class="critique-meta mb-4 flex flex-wrap gap-2 text-xs text-subtle">
          <span><strong>Status:</strong> ${critique.status || 'Unknown'}</span>
          <span>·</span>
          <span><strong class="text-ink">Severity:</strong> ${critique.severity}</span>
        </div>

        <div class="critique-desc mb-4 leading-[1.8] text-subtle">
          <p>${critique.excerpt || critique.description}</p>
        </div>
        
        <div class="critique-read-more mt-auto text-sm font-medium text-brand group-hover:underline group-focus-visible:underline underline-offset-4">
          Read full critique →
        </div>
      </div>
    </a>
  `;
}

function setupCritiqueFilters() {
  const filterBar = document.getElementById('critique-filters');
  const grid = document.getElementById('critique-grid');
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
    const cards = grid.querySelectorAll('.critique-card-link');

    cards.forEach(card => {
      if (filter === 'All' || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
}
