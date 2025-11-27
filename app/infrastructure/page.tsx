import InfraOverview from "@/components/sections/infra-overview"

export default function InfrastructurePage() {
  return (
    <main className="container mx-auto px-4 py-16 md:py-24">
      <header className="mb-12">
        <h1 className="text-3xl md:text-4xl font-semibold">Infrastructure</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Modern tech stack across multiple regions with resilient networking and observability.
        </p>
      </header>
      <InfraOverview />
    </main>
  )
}
