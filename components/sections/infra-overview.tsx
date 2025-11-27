type Props = { compact?: boolean }

const TECHNOLOGIES = [
  { name: "KVM", icon: null },
  { name: "WireGuard", icon: null },
  { name: "Prometheus", icon: null },
  { name: "Grafana", icon: null },
]

const REGIONS = [
  { code: "nyc1", name: "New York, US" },
  { code: "ams1", name: "Amsterdam, NL" },
  { code: "sin1", name: "Singapore, SG" },
  { code: "syd1", name: "Sydney, AU" },
]

export default function InfraOverview({ compact = false }: Props) {
  return (
    <section aria-label="Infrastructure overview" className="space-y-10">
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 p-6 bg-white/5">
          <h3 className="font-medium mb-4">Stack</h3>
          <ul className="grid grid-cols-2 gap-4">
            {TECHNOLOGIES.map((t) => (
              <li key={t.name} className="flex items-center gap-3">
                <span>{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 p-6 bg-white/5">
          <h3 className="font-medium mb-4">Regions</h3>
          <ul className="grid grid-cols-2 gap-3">
            {REGIONS.map((r) => (
              <li key={r.code} className="flex items-center gap-3">
                <span className="text-sm">{r.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!compact && (
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-6">
          <h3 className="font-medium mb-3">Network</h3>
          <p className="text-sm text-muted-foreground">
            Global anycast for status endpoints, regional peering, and low-latency edge ingress. We continuously monitor
            path performance and route around issues.
          </p>
        </div>
      )}
    </section>
  )
}
