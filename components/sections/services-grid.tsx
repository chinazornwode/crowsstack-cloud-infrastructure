type Props = {
  compact?: boolean
}

const TIERS = [
  {
    name: "Developer",
    price: "$9/mo",
    description: "Best for tinkering and small projects.",
    features: ["1 vCPU", "1 GB RAM", "10 GB SSD", "1 IPv4 + /64 IPv6"],
    icon: null,
  },
  {
    name: "Growth",
    price: "$39/mo",
    description: "Scale confidently and keep latency low.",
    features: ["2 vCPU", "4 GB RAM", "60 GB SSD", "2 IPv4 + /56 IPv6"],
    icon: null,
  },
  {
    name: "Pro",
    price: "$99/mo",
    description: "For high-throughput services and APIs.",
    features: ["4 vCPU", "8 GB RAM", "160 GB SSD", "4 IPv4 + /48 IPv6"],
    icon: null,
  },
]

export default function ServicesGrid({ compact = false }: Props) {
  return (
    <section aria-label="Services and pricing">
      <div className={`grid gap-6 ${compact ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"}`}>
        {TIERS.map((tier) => (
          <article
            key={tier.name}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md p-6"
          >
            <header className="flex items-center gap-3 mb-3">
              <h3 className="text-lg font-medium">{tier.name}</h3>
            </header>
            <p className="text-sm text-muted-foreground">{tier.description}</p>

            <p className="mt-4 text-2xl font-semibold">{tier.price}</p>

            <ul className="mt-4 space-y-2 text-sm">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {!compact && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
          <h4 className="font-medium mb-2">Add-ons</h4>
          <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
            <li>Additional IPv4 addresses</li>
            <li>Private networking</li>
            <li>Reserved capacity</li>
          </ul>
        </div>
      )}
    </section>
  )
}
