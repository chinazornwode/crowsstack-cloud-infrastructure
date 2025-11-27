export default function AboutContactPage() {
  return (
    <main className="container mx-auto px-4 py-16 md:py-24">
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold">About &amp; Contact</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          CrowsStack is a developer-first mini cloud provider focused on clear pricing, predictable performance, and
          infrastructure you can trust.
        </p>
      </header>

      <section aria-labelledby="mission" className="mb-12">
        <h2 id="mission" className="text-2xl font-semibold mb-4">
          Our Mission
        </h2>
        <p className="text-muted-foreground max-w-3xl">
          We build efficient infrastructure that teams can control and scale. Our approach emphasizes transparency,
          security, and a privacy-first design across compute, networking, and communications APIs.
        </p>
      </section>

      <section aria-labelledby="privacy" className="mb-12">
        <h2 id="privacy" className="text-2xl font-semibold mb-4">
          Privacy &amp; Compliance
        </h2>
        <p className="text-muted-foreground max-w-3xl">
          We take privacy seriously. Messaging and notifications sent through integrated providers (e.g., WhatsApp Cloud
          API) are handled with minimal, purpose-bound processing. You control opt-ins and can revoke consent at any
          time. Review our{" "}
          <a className="underline" href="/legal/privacy">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a className="underline" href="/legal/terms">
            Terms of Service
          </a>{" "}
          for details.
        </p>
      </section>

      <section aria-labelledby="contact" className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 id="contact" className="text-2xl font-semibold mb-4">
            Get in touch
          </h2>
          {/* UI-only form component remains as-is elsewhere; this page focuses on messaging */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <form className="space-y-4" aria-label="Contact form (UI only)">
              <div>
                <label htmlFor="ct-name" className="block text-sm mb-1">
                  Name
                </label>
                <input
                  id="ct-name"
                  className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Ada Lovelace"
                />
              </div>
              <div>
                <label htmlFor="ct-email" className="block text-sm mb-1">
                  Email
                </label>
                <input
                  id="ct-email"
                  type="email"
                  className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="ct-message" className="block text-sm mb-1">
                  Message
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Tell us about your use case…"
                />
              </div>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-1.5" />
                <span>
                  I consent to be contacted about my inquiry and understand I can opt out anytime. See{" "}
                  <a className="underline" href="/legal/privacy">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>
              <button type="button" className="rounded-full bg-white/20 hover:bg-white/25 transition px-5 py-2">
                Send (UI only)
              </button>
            </form>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Prefer email? Write to{" "}
            <a className="underline" href="mailto:hello@crowsstack.cloud">
              hello@crowsstack.cloud
            </a>
            .
          </p>
        </div>

        <aside aria-label="Company details" className="rounded-2xl border border-white/10 p-6 bg-white/5">
          <h3 className="font-medium mb-3">Company</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Privacy contact: privacy@crowsstack.cloud</li>
            <li>Legal contact: legal@crowsstack.cloud</li>
            <li>Support: support@crowsstack.cloud</li>
          </ul>

          <h3 className="font-medium mt-6 mb-3">Transparency</h3>
          <p className="text-sm text-muted-foreground">
            We publish changes to our policies on this site. Significant updates are highlighted with an updated “Last
            updated” date and, when appropriate, additional notice.
          </p>
        </aside>
      </section>
    </main>
  )
}
