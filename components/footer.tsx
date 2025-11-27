import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-10 text-sm text-muted-foreground">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span>CrowsStack</span>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-4">
              <li>
                <Link className="hover:underline" href="/legal/terms">
                  Terms
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/legal/privacy">
                  Privacy
                </Link>
              </li>
              <li>
                <Link className="hover:underline" href="/about-contact">
                  Contact
                </Link>
              </li>
              <li>
                <a className="hover:underline" href="mailto:hello@crowsstack.cloud" target="_blank" rel="noreferrer">
                  hello@crowsstack.cloud
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-6 text-xs opacity-70">© {new Date().getFullYear()} CrowsStack. All rights reserved.</p>
      </div>
    </footer>
  )
}
