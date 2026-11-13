import EmbedSnippet from "@calcom/embed-snippet";

export function renderContact(container) {
  container.innerHTML = `
    <section class="section py-6 max-[960px]:py-3">
      <div class="container mx-auto w-full max-w-[1200px] px-6 max-[460px]:px-[14px]">
        <div class="section-header mb-4 max-[960px]:mb-2">
          <h1 class="section-title animate-on-scroll mb-4 font-heading text-[2rem] font-normal tracking-[-0.5px] text-ink max-[768px]:text-2xl">Get in Touch</h1>
          <p class="section-subtitle animate-on-scroll mb-4 text-lg leading-[1.8] text-subtle">Have a project in mind, a question, or just want to say hello? I'd love to hear from you at <a class="contact-email" href="mailto:venkata.srk@outlook.com">venkata.srk@outlook.com</a>. Or, if you prefer a live conversation, you can book a time below.</p>
        </div>

        <div class="contact-calendar-layout animate-on-scroll mx-auto mt-8 w-full max-w-[920px]">
          <div id="my-cal-inline" class="contact-calendar-embed w-full"></div>
        </div>
      </div>
    </section>
  `;

  // Setup Calendar
  setupCalendar();
}

async function setupCalendar() {
  try {
    const cal = EmbedSnippet("https://app.cal.com/embed/embed.js");
    
    cal("init", "15min", { origin: "https://app.cal.com" });
    
    cal.ns["15min"]("inline", {
      elementOrSelector: "#my-cal-inline",
      calLink: "venkatasrk/15min",
      layout: "month_view",
      config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true"}
    });
    
    cal.ns["15min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
  } catch (error) {
    console.error("Failed to load Cal embed:", error);
  }
}
