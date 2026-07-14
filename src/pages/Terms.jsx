import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Terms() {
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
          Terms of Service
        </h1>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted mb-12">
          Last updated: July 2026
        </p>

        <div className="space-y-8 text-muted leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">1. Orders</h2>
            <p>
              Orders are placed via WhatsApp or Instagram DM. An order is confirmed once
              we send you an order number and payment is received. All pieces are limited
              runs — an item is only reserved for you after confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">2. Pricing & payment</h2>
            <p>
              Prices are listed in Malaysian Ringgit (RM) and include packaging.
              Shipping is calculated at confirmation. We accept bank transfer,
              Touch 'n Go and card payment links.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">3. Shipping</h2>
            <p>
              Orders are dispatched from Kuala Lumpur within 48 hours of confirmation
              (business days), with tracking sent to your WhatsApp. Delivery times
              depend on the courier and your location.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">4. Exchanges</h2>
            <p>
              Wrong size? Message us within 7 days of delivery. Items must be unworn,
              unwashed and with tags attached. Exchanges are subject to remaining stock —
              limited runs mean we cannot always guarantee your size is available.
              Return shipping is borne by the customer unless the item is faulty.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">5. Faulty items</h2>
            <p>
              If a piece arrives damaged or develops a manufacturing fault within 30 days,
              send us photos and we will replace or refund it — our choice of remedy,
              your choice of hassle level: zero.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-xl text-ink mb-3 uppercase">6. Contact</h2>
            <p>
              Questions about these terms? Contact{' '}
              <a href="mailto:lucaskhor18@gmail.com" className="text-ink underline decoration-primary decoration-2 hover:opacity-70 transition">
                lucaskhor18@gmail.com
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
