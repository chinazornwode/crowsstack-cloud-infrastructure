import ServicesGrid from "@/components/sections/services-grid"

export default function ServicesPage() {
  return (
    <main className="container mx-auto px-4 py-16 md:py-24">
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Services & Pricing</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Flexible compute, IP leasing, and networking built for pragmatists and performance chasers.
        </p>
      </header>

      <ServicesGrid />
    </main>
  )
}
