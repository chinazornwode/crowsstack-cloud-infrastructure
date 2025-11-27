import Hero from "@/components/sections/hero"
import ServicesGrid from "@/components/sections/services-grid"
import InfraOverview from "@/components/sections/infra-overview"

export default function HomePage() {
  return (
    <main>
      <Hero />

      {/* Privacy & Compliance callout for brand consistency */}
      <section aria-labelledby="trust-and-compliance" className="container mx-auto px-4 pt-6 md:pt-10 pb-12 md:pb-16">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 id="trust-and-compliance" className="text-xl md:text-2xl font-semibold">
            Privacy-first. Transparent by default.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-3xl">
            CrowsStack aligns with leading messaging and cloud provider policies (including WhatsApp Cloud API) and
            processes only what&apos;s necessary to deliver your services. Consent and opt-out controls remain in your
            hands. Read our{" "}
            <a className="underline" href="/legal/privacy">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a className="underline" href="/legal/terms">
              Terms of Service
            </a>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="services-preview" className="container mx-auto px-4 py-16 md:py-24">
        <h2 id="services-preview" className="text-2xl md:text-3xl font-semibold mb-8">
          Services at a glance
        </h2>
        <ServicesGrid compact />
      </section>

      <section aria-labelledby="infra-preview" className="container mx-auto px-4 py-16 md:py-24">
        <h2 id="infra-preview" className="text-2xl md:text-3xl font-semibold mb-8">
          Infrastructure &amp; Coverage
        </h2>
        <InfraOverview compact />
      </section>
    </main>
  )
}
