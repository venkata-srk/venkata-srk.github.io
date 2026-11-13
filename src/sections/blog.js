import blogData from '../data/blog.json';

export function renderBlog(container) {
  const allTags = [...new Set(blogData.flatMap(post => post.tags))];

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header animate-on-scroll mb-4 max-[960px]:mb-2">
          <h1 class="section-title mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Blog</h1>
          <p class="section-subtitle mb-4 text-lg leading-[1.8] text-subtle">Thoughts on building products, shipping quality, and bridging the gap between code and business.</p>
          <div class="filter-bar animate-on-scroll mb-8 flex flex-wrap justify-center gap-2 mt-6" id="blog-filters">
            <button class="filter-btn active cursor-pointer border border-control bg-panel px-5 py-2 text-sm font-medium text-subtle transition-colors duration-150 hover:bg-[var(--color-tag-bg)] hover:text-ink aria-pressed:border-[var(--color-accent-fill-border)] aria-pressed:bg-brand-fill aria-pressed:text-on-brand aria-pressed:shadow-[inset_0_-3px_0_var(--color-on-accent)]" data-filter="all">All</button>
            ${allTags.map(tag => `<button class="filter-btn cursor-pointer border border-control bg-panel px-5 py-2 text-sm font-medium text-subtle transition-colors duration-150 hover:bg-[var(--color-tag-bg)] hover:text-ink aria-pressed:border-[var(--color-accent-fill-border)] aria-pressed:bg-brand-fill aria-pressed:text-on-brand aria-pressed:shadow-[inset_0_-3px_0_var(--color-on-accent)]" data-filter="${tag}">${tag}</button>`).join('')}
          </div>
        </div>

        <div class="stagger-children" id="blog-grid">
          ${blogData.map(post => renderBlogCard(post)).join('')}
        </div>
      </div>
    </section>
  `;

  // Setup filters
  setupBlogFilters();
}

export function renderBlogArticle(container, articleId) {
  const post = blogData.find(p => p.id === articleId);

  if (!post) {
    container.innerHTML = `
      <section class="section py-6 max-[960px]:py-3">
        <div class="container text-center mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
          <h2>Article not found</h2>
          <p class="text-muted mt-1">The article you're looking for doesn't exist.</p>
          <a href="/blog" class="btn btn-primary mt-2 inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-[var(--color-accent-fill-border)] bg-brand-fill text-on-brand hover:-translate-y-px hover:bg-brand-fill-hover hover:text-on-brand">Back to Blog</a>
        </div>
      </section>
    `;
    return;
  }

  // Split content into paragraphs
  const paragraphs = post.content.split('\n\n').map(p => p.trim()).filter(Boolean);

  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="blog-article">
          <a href="/blog" class="blog-back-btn animate-on-scroll mb-6 inline-flex items-center gap-2 font-medium text-brand hover:gap-4 hover:text-[var(--color-accent-hover)]">← Back to Blog</a>
          <div class="blog-article-header animate-on-scroll">
            <h1 class="blog-article-title mb-4 font-heading text-[2rem] font-normal leading-[1.2] tracking-[-1px] text-ink">${post.title}</h1>
            <div class="blog-article-meta">
              <span>${formatDate(post.date)}</span>
              <span>·</span>
              <span>${post.readingTime}</span>
            </div>
            <div class="blog-tags">
              ${post.tags.map(tag => `<span class="tag tag-accent inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle">${tag}</span>`).join('')}
            </div>
          </div>
          <div class="blog-article-content animate-on-scroll">
            ${paragraphs.map(p => `<p>${p}</p>`).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderBlogCard(post) {
  return `
    <a href="/blog/${post.id}" class="blog-card-link" data-tags='${JSON.stringify(post.tags)}'>
      <div class="card blog-card animate-on-scroll border-t border-line py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand">
        <div class="blog-date">
          <span>${formatDate(post.date)}</span>
          <span>·</span>
          <span>${post.readingTime}</span>
        </div>
        <h3 class="blog-title">${post.title}</h3>
        <p class="blog-excerpt">${post.excerpt}</p>
        <div class="blog-tags">
          ${post.tags.map(tag => `<span class="tag tag-accent inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle">${tag}</span>`).join('')}
        </div>
      </div>
    </a>
  `;
}

function setupBlogFilters() {
  const filterBar = document.getElementById('blog-filters');
  const grid = document.getElementById('blog-grid');
  if (!filterBar || !grid) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    // Update active state
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const cards = grid.querySelectorAll('.blog-card-link');

    cards.forEach(card => {
      const tags = JSON.parse(card.dataset.tags);
      if (filter === 'all' || tags.includes(filter)) {
        card.style.display = '';
        card.querySelector('.card').style.opacity = '1';
        card.querySelector('.card').style.transform = 'translateY(0)';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
