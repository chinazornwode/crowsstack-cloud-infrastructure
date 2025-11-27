"use client"

import * as React from "react"
import LoginForm from "@/components/forms/login-form"
import RegisterForm from "@/components/forms/register-form"

export default function UserPortalPage() {
  const [mode, setMode] = React.useState<"login" | "register">("login")

  return (
    <main className="container mx-auto px-4 py-16 md:py-24">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-semibold">User Portal</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Access your dashboard, manage services, and view billing. (UI only in this demo)
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
          <div className="flex gap-2 mb-6" role="tablist" aria-label="Authentication tabs">
            <button
              role="tab"
              aria-selected={mode === "login"}
              className={`px-4 py-2 rounded-full text-sm transition ${
                mode === "login" ? "bg-white/10" : "hover:bg-white/5"
              }`}
              onClick={() => setMode("login")}
            >
              Login
            </button>
            <button
              role="tab"
              aria-selected={mode === "register"}
              className={`px-4 py-2 rounded-full text-sm transition ${
                mode === "register" ? "bg-white/10" : "hover:bg-white/5"
              }`}
              onClick={() => setMode("register")}
            >
              Register
            </button>
          </div>

          {mode === "login" ? <LoginForm /> : <RegisterForm />}
        </div>

        {/* Placeholder dashboard */}
        <section
          aria-label="Dashboard preview"
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-md p-6"
        >
          <h2 className="text-xl font-medium mb-4">Dashboard (Preview)</h2>
          <p className="text-sm text-muted-foreground">
            After authenticating, manage your IP leases, instances, regions, and billing here. This is a read-only
            placeholder for the UI.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 p-4 bg-white/5">
              <h3 className="font-medium mb-1">Active Instances</h3>
              <p className="text-sm text-muted-foreground">3 running, 1 stopped</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4 bg-white/5">
              <h3 className="font-medium mb-1">Assigned IPs</h3>
              <p className="text-sm text-muted-foreground">5 IPv4, 12 IPv6</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4 bg-white/5">
              <h3 className="font-medium mb-1">Bandwidth</h3>
              <p className="text-sm text-muted-foreground">2.3 TB / 10 TB</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4 bg-white/5">
              <h3 className="font-medium mb-1">Billing</h3>
              <p className="text-sm text-muted-foreground">Next invoice: $128.40</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
