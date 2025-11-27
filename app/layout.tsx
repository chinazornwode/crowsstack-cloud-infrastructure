import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

// Poppins for all text
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "CrowsStack — Mini Cloud Provider",
  description: "CrowsStack provides modern mini-cloud and IP leasing services for developers and tech teams.",
    generator: 'v0.app'
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        {/* Theme provider is available by default in this template; kept minimal */}
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          {/* Floating navbar sits above content */}
          <Navbar />
          <div className="pt-20 md:pt-24">{props.children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
