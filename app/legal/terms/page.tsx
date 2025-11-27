export default function TermsPage() {
  return (
    <main className="container mx-auto px-4 py-16 md:py-24 prose prose-invert max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
      <p className="text-sm text-muted-foreground mb-8">Last updated: {new Date().toLocaleDateString()}.</p>

      <h2 className="text-2xl font-semibold mb-3">Agreement</h2>
      <p className="mb-6">
        These Terms of Service (“Terms”) govern your access to and use of CrowsStack services. By using our services,
        you agree to these Terms.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Accounts and Responsibilities</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>You are responsible for your account, credentials, and safeguarding access tokens and API keys.</li>
        <li>
          You must ensure your use complies with applicable laws and the policies of any integrated providers (e.g.,
          WhatsApp Cloud API, email, or other messaging APIs).
        </li>
        <li>You must maintain accurate contact, billing, and compliance information.</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Acceptable Use</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>No illegal, harmful, abusive, or infringing activity.</li>
        <li>No unauthorized access, probing, or interference with our systems or third-party services.</li>
        <li>
          No spam or unsolicited communications; you must have a lawful basis and valid consent for any messaging.
        </li>
        <li>
          No transmission of malware or content that violates privacy, intellectual property, or applicable regulations.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Messaging via WhatsApp Cloud API and Other Providers</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>
          <strong className="font-medium">Consent:</strong> You must obtain, record, and maintain end-user consent for
          messaging, including applicable WhatsApp Business Policies requirements. You must promptly honor opt-out
          requests.
        </li>
        <li>
          <strong className="font-medium">Content and Templates:</strong> When templates are required by a provider
          (e.g., WhatsApp), you are responsible for ensuring template approval and compliance with all provider rules.
        </li>
        <li>
          <strong className="font-medium">Rate Limits and Quality:</strong> You must adhere to provider rate limits and
          quality thresholds; we may throttle or suspend traffic to protect service quality and comply with provider
          policies.
        </li>
        <li>
          <strong className="font-medium">Data Handling:</strong> You are responsible for lawful collection and
          processing of end-user data. We process message content and metadata only to deliver the service, provide
          support, and comply with law.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Service Levels and Modifications</h2>
      <p className="mb-6">
        We continually improve and may modify features or APIs. We strive for high availability but do not guarantee
        uninterrupted service. Maintenance or provider incidents may affect messaging and delivery.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Fees and Billing</h2>
      <p className="mb-6">
        Fees, taxes, and billing cycles are specified at purchase time or in your account. You are responsible for
        charges from third-party messaging providers (e.g., per-message fees) unless otherwise agreed.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Privacy</h2>
      <p className="mb-6">
        Our processing of personal data is described in the CrowsStack Privacy Policy. By using our services, you
        acknowledge and agree to that policy.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Suspension and Termination</h2>
      <ul className="list-disc pl-6 space-y-2 mb-6">
        <li>
          We may suspend or terminate access for violations of these Terms, legal requirements, or provider policies, or
          to protect the integrity and security of the service.
        </li>
        <li>
          Either party may terminate at any time as specified in your order or account settings; accrued fees remain
          payable.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Warranties and Disclaimers</h2>
      <p className="mb-6">
        Services are provided “as is” and “as available” without warranties of any kind, express or implied. We disclaim
        implied warranties of merchantability, fitness for a particular purpose, and non-infringement to the maximum
        extent permitted by law.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Limitation of Liability</h2>
      <p className="mb-6">
        To the fullest extent permitted by law, CrowsStack and its suppliers are not liable for indirect, incidental,
        special, consequential, or punitive damages, or for lost profits, revenues, data, or goodwill. Our aggregate
        liability under these Terms will not exceed the amount paid for the services in the 12 months preceding the
        claim.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Indemnification</h2>
      <p className="mb-6">
        You agree to indemnify and hold CrowsStack harmless from claims arising out of or related to your use of the
        services, your content, or your violation of these Terms or applicable laws and provider policies.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Governing Law</h2>
      <p className="mb-6">
        These Terms are governed by the laws of the jurisdiction specified in your order or account, without regard to
        conflict of laws principles. Venue shall lie in the competent courts of that jurisdiction.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Contact</h2>
      <p className="mb-6">
        For questions about these Terms, contact{" "}
        <a href="mailto:legal@crowsstack.cloud" className="underline">
          legal@crowsstack.cloud
        </a>
        .
      </p>
    </main>
  )
}
