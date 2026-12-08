export function renderAbout(container) {
  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="about-layout grid grid-cols-[300px_minmax(0,1fr)] items-start gap-12 max-[768px]:grid-cols-1">
          <div class="about-avatar animate-on-scroll sticky top-[calc(var(--nav-height)+var(--space-xl))] flex aspect-square w-full items-center justify-center text-[6rem] max-[768px]:static max-[768px]:mx-auto max-[768px]:w-[200px] rounded-none border border-ink bg-line">
            👤
          </div>
          <div class="about-content">
            <h2 class="animate-on-scroll mb-6 font-heading text-[2rem] font-bold">About Me</h2>
            <p class="animate-on-scroll mb-6 leading-[1.8] text-subtle">
              I'm Venkata, a <strong class="font-semibold text-ink">software engineer turned product manager and builder</strong> with keen inclination towards UI/UX & Design in general. I have a decade of experience in IT overall.
            </p>
            <p class="animate-on-scroll mb-6 leading-[1.8] text-subtle">
              I started as a backend developer, translating business requirements into software. Very soon, I became curious about the decisions behind those requirements, which led me to pursue an MBA. I kept building along the way working in multiple roles like full-stack engineer, iOS developer, cloud engineer and eventually leading a product team.
            </p>
            <p class="animate-on-scroll mb-6 leading-[1.8] text-subtle">
              My innate curiosity urges me to quickly explore anything that captures my attention. I started spotting issues in the products I used, which led me to document critiques of well-known platforms. I am an avid believer that a good design has intrinsic power to attract & retain the audience.
            </p>
            <p class="animate-on-scroll mb-6 leading-[1.8] text-subtle">
              I've worked at a consulting firm, an enterprise product company, and a startup, with clients across Australia, the Middle East, Europe, and the US. Working in both consulting and product teams has helped me see problems from different sides.
            </p>
            <p class="animate-on-scroll mb-6 leading-[1.8] text-subtle">
              Today, I leverage LLMs and other AI tools to speed up research, prototyping, development, debugging, and experimentation while building AI-enabled solutions.
            </p>
            <a class="btn btn-secondary animate-on-scroll inline-flex items-center gap-2 border px-7 py-3 text-sm font-semibold no-underline transition-all duration-150 border-control bg-transparent text-ink hover:-translate-y-0.5 hover:border-brand hover:text-brand" href="https://www.linkedin.com/in/venkatasrk/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn →</a>

            <div class="skills-grid animate-on-scroll mt-8 grid grid-cols-2 gap-6 max-[768px]:grid-cols-1">
              <div class="skill-category">
                <h4>🛠️ Engineering</h4>
                <div class="skill-tags flex flex-wrap gap-1">
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Python</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">GenAI & Agentic AI</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Java</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">React</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">AWS</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">SQL</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">APIs</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">System Design</span>
                </div>
              </div>
              <div class="skill-category">
                <h4>🧠 Product</h4>
                <div class="skill-tags flex flex-wrap gap-1">
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">User Research</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Wireframing</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">PRDs</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">A/B Testing</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Roadmapping</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Feature Prioritization</span>
                </div>
              </div>
              <div class="skill-category">
                <h4>🔍 Quality</h4>
                <div class="skill-tags flex flex-wrap gap-1">
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Test Strategy</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Accessibility</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Performance</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">CI/CD Pipelines</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Code Review</span>
                </div>
              </div>
              <div class="skill-category">
                <h4>📊 Business</h4>
                <div class="skill-tags flex flex-wrap gap-1">
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Metrics & KPIs</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Stakeholder Mgmt</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Cost Analysis</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Go-to-Market</span>
                  <span class="tag inline-flex items-center border border-line bg-[var(--color-tag-bg)] px-3 py-1 text-xs font-medium text-subtle rounded-none">Competitive Analysis</span>
                </div>
              </div>
            </div>

            <div class="resume-section animate-on-scroll mt-16">
              <h3 class="mb-6 border-b border-line pb-2 font-heading text-2xl">Experience</h3>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Technology &amp; Product Consultant</h4>
                  <span class="text-sm text-subtle">January 2026 — Present</span>
                </div>
                <p class="mb-2 font-medium text-brand">CosmoMelon Labs</p>
              </div>
              
              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Product Owner</h4>
                  <span class="text-sm text-subtle">December 2025 — August 2026</span>
                </div>
                <p class="mb-2 font-medium text-brand">May Lane Inc | Toronto, CA</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Product Owner & Founding Engineer</h4>
                  <span class="text-sm text-subtle">April 2025 — December 2025</span>
                </div>
                <p class="mb-2 font-medium text-brand">InvoiceBingo | Remote, CA</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Consultant</h4>
                  <span class="text-sm text-subtle">July 2024 — March 2025</span>
                </div>
                <p class="mb-2 font-medium text-brand">Independent | Remote, IN</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Senior Software Engineer</h4>
                  <span class="text-sm text-subtle">June 2022 — June 2024</span>
                </div>
                <p class="mb-2 font-medium text-brand">TriNet Zenefits | Bangalore, IN</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Software Development Engineer 2</h4>
                  <span class="text-sm text-subtle">April 2018 — June 2022</span>
                </div>
                <p class="mb-2 font-medium text-brand">Amadeus Labs | Bangalore, IN</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Systems Engineer</h4>
                  <span class="text-sm text-subtle">May 2016 — April 2018</span>
                </div>
                <p class="mb-2 font-medium text-brand">Infosys | Bangalore, IN</p>
              </div>

              <h3 class="mt-16 mb-6 border-b border-line pb-2 font-heading text-2xl">Education</h3>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">Bridge to IT Careers</h4>
                  <span class="text-sm text-subtle">2026</span>
                </div>
                <p class="mb-2 font-medium text-brand">Seneca Polytechnic | Toronto, CA</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">MBA, Finance</h4>
                  <span class="text-sm text-subtle">2017 — 2019</span>
                </div>
                <p class="mb-2 font-medium text-brand">Pondicherry University | Pondicherry, India</p>
              </div>

              <div class="resume-item mb-6">
                <div class="mb-1 flex items-baseline justify-between">
                  <h4 class="text-lg font-medium">B.E, Electronics & Communication Engineering</h4>
                  <span class="text-sm text-subtle">2012 — 2016</span>
                </div>
                <p class="mb-2 font-medium text-brand">Andhra University | Visakhapatnam, India</p>
              </div>

              <h3 class="certifications-heading my-12 border-b border-line pb-2 font-heading text-2xl">Certifications</h3>
              <ul class="certifications-list grid gap-6">
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Certified Scrum Product Owner (CSPO)</h4>
                    <span>Issued December 2026</span>
                  </div>
                  <p>Scrum Alliance</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://app.badgecert.com/public/badges/b7327pgw" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Newcomer Employment and Entrepreneurship Skills Hub (NEESH)</h4>
                    <span>Issued December 2026</span>
                  </div>
                  <p>Diversity Institute, TMU</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://certificate.bcdiploma.com/check/05154BD5EEE15755250179370A09F1159951CD9313DCA28F260A096D36E16D78a3d1bVE5UkFLRUNkU1p3b21sNW1VK0VKZFIzNW5UMm42dFAyajRNZklxQ0FReEVp" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Microsoft Certified: Azure Fundamentals (AZ-900)</h4>
                    <span>Issued November 2026</span>
                  </div>
                  <p>Microsoft</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://www.credly.com/badges/60a9d7f6-97f4-4e3f-847e-9a8d509aca8a/public_url" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Digital Accessibility Fundamentals</h4>
                    <span>Issued September 2026</span>
                  </div>
                  <p>Intopia</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://www.credly.com/badges/d3bb463a-1dce-4ecb-80b6-05b8ed8c8210" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Generative AI for Project Managers</h4>
                    <span>Issued September 2026</span>
                  </div>
                  <p>Project Management Institute</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://www.credly.com/badges/25fb755b-5608-4012-9627-b457afe4f201" target="_blank" rel="noopener noreferrer">View credential →</a>
                    <a href="/Certificate_of_Completion_Generative_AI_Overview_for_Project_Managers_Aathee.pdf" target="_blank" rel="noopener noreferrer">View certificate PDF →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>IAM Fundamentals</h4>
                    <span>Issued September 2026</span>
                  </div>
                  <p>Ping Identity</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://www.credly.com/badges/c5fbc539-ad84-4c05-b013-8e08ddd7135e" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>Introduction to Model Context Protocol</h4>
                    <span>Issued June 2026</span>
                  </div>
                  <p>Anthropic</p>
                  <div class="certification-links flex flex-wrap gap-2">
                    <a href="https://verify.skilljar.com/c/mzixmmsyufgw" target="_blank" rel="noopener noreferrer">View credential →</a>
                  </div>
                </li>
                <li class="certification-item">
                  <div class="certification-item-header mb-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h4>SAFe 4 Practitioner</h4>
                    <span>Issued December 2018 · Expired</span>
                  </div>
                  <p>Scaled Agile, Inc.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
