import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background text-ink">
      <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:opacity-70 transition mb-10">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="flex items-center gap-2 mb-8">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#0A0A0B">
              <path d="M6 5 L12 19 L18 5 L14.8 5 L12 12 L9.2 5 Z" />
            </svg>
          </span>
          <span className="font-display font-bold text-lg uppercase">Vanta Supply</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-2 uppercase">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-12">
          Last updated: July 2026
        </p>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">1. Who we are</h2>
            <p>
              VANTA Supply ("we", "us") sells limited-run streetwear and accessories.
              This policy explains how we handle personal information you share with us
              through this website, WhatsApp or Instagram.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">2. What we collect</h2>
            <p>
              When you order or enquire we collect the details you provide: your name,
              contact number, email, delivery address, order details and any photos you
              attach. Payment happens through your bank, TNG or card provider — we never
              see or store full payment credentials.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">3. How we use it</h2>
            <p>
              We use your information to process and deliver your order, handle exchanges,
              and reply to enquiries. We do not sell your data or add you to mailing lists
              you didn't ask for.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">4. Storage & security</h2>
            <p>
              Order records are stored securely and kept only as long as needed for
              deliveries, exchanges and legal requirements.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">5. Your rights</h2>
            <p>
              You may request a copy of the personal data we hold about you, ask us to
              correct it, or ask us to delete it. Contact{' '}
              <a href="mailto:lucaskhor18@gmail.com" className="text-ink underline decoration-primary decoration-2 hover:opacity-70 transition">
                lucaskhor18@gmail.com
              </a>{' '}
              and we will respond promptly.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">6. Changes</h2>
            <p>
              We may update this policy from time to time. Material changes will be
              reflected on this page with a new "last updated" date.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
