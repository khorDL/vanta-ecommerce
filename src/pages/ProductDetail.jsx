import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  MessageCircle,
  Truck,
  RefreshCw,
  BadgeCheck,
} from 'lucide-react'
import { PRODUCTS, waLink } from '../data.js'

function BrandMark() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="#0A0A0B">
        <path d="M6 5 L12 19 L18 5 L14.8 5 L12 12 L9.2 5 Z" />
      </svg>
    </span>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = PRODUCTS.find((p) => p.slug === slug)

  const [activeImg, setActiveImg] = useState(0)
  const [size, setSize] = useState(null)

  // Reset state + scroll to top when navigating between products
  useEffect(() => {
    window.scrollTo(0, 0)
    setActiveImg(0)
    setSize(product && product.sizes.length === 1 ? product.sizes[0] : null)
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 px-6 text-center">
        <BrandMark />
        <h1 className="font-display font-bold text-3xl text-ink uppercase">Piece not found</h1>
        <p className="text-muted max-w-sm">
          That drop may have sold out and left the shelf. Check the current lineup instead.
        </p>
        <Link
          to="/#shop"
          className="magnetic-btn inline-flex items-center gap-2 bg-ink text-primary font-bold px-7 py-3.5 rounded-full"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to the drop
        </Link>
      </div>
    )
  }

  const related = PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3)
  const orderReady = Boolean(size)
  const orderText = `${product.name} (${product.price})${size ? ` — size ${size}` : ''}`

  return (
    <div className="min-h-screen bg-background text-ink">
      {/* Top bar */}
      <header className="sticky top-0 z-40 glass border-b border-divider/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/#shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink/70 hover:text-ink transition lift-on-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the drop
          </Link>
          <Link to="/" className="flex items-center gap-2">
            <BrandMark />
            <span className="font-display font-bold tracking-tight uppercase hidden sm:inline">
              Vanta Supply
            </span>
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="relative rounded-4xl overflow-hidden bg-deep aspect-[4/5]">
              <img
                key={activeImg}
                src={product.gallery[activeImg]}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ animation: 'pd-fade 0.4s ease-out' }}
              />
              <span className="absolute top-5 left-5 font-mono text-[10px] uppercase tracking-widest text-deep bg-primary px-2.5 py-1 rounded-full">
                {product.tag}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative rounded-2xl overflow-hidden aspect-square border-2 transition-all duration-300 ${
                    activeImg === i
                      ? 'border-ink shadow-lg shadow-ink/15'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
              {product.run}
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight uppercase mt-3 leading-[1.02]">
              {product.name.split(' — ')[0]}
              {product.name.includes(' — ') && (
                <span className="block font-serif italic font-medium text-ink/60 normal-case text-3xl sm:text-4xl mt-1">
                  {product.name.split(' — ')[1]}
                </span>
              )}
            </h1>
            <p className="font-mono text-2xl mt-4">
              <span className="bg-primary px-2 py-0.5">{product.price}</span>
            </p>

            <p className="text-muted text-base sm:text-lg leading-relaxed mt-6 max-w-lg">
              {product.blurb}
            </p>

            {/* Size selector */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3 max-w-lg">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {product.sizes.length > 1 ? 'Pick your size' : 'Size'}
                </p>
                {product.sizes.length > 1 && (
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    Oversized fit — size down if unsure
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`min-w-[3.25rem] px-4 py-3 rounded-xl font-display font-bold text-sm transition-all duration-300 ${
                      size === s
                        ? 'bg-ink text-primary scale-105 shadow-lg shadow-ink/25'
                        : 'bg-white border border-divider text-ink hover:border-ink/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Order CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg">
              <a
                href={orderReady ? waLink(orderText) : undefined}
                target="_blank"
                rel="noreferrer"
                aria-disabled={!orderReady}
                onClick={(e) => !orderReady && e.preventDefault()}
                className={`magnetic-btn flex-1 inline-flex items-center justify-center gap-2 font-bold px-7 py-4 rounded-full transition-all ${
                  orderReady
                    ? 'bg-primary text-deep shadow-xl shadow-primary/40'
                    : 'bg-divider/60 text-muted cursor-not-allowed'
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                {orderReady ? 'Order on WhatsApp' : 'Pick a size first'}
              </a>
              <a
                href={waLink(`${product.name} — quick question`)}
                target="_blank"
                rel="noreferrer"
                className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white border border-divider text-ink font-medium px-7 py-4 rounded-full hover:border-ink/50 transition"
              >
                Ask a question
              </a>
            </div>
            <p className="text-xs text-muted mt-3">
              Ordering opens WhatsApp with your piece and size pre-filled — we confirm
              within the hour with payment options.
            </p>

            {/* Details */}
            <div className="mt-10 border border-divider rounded-3xl overflow-hidden bg-white max-w-lg">
              {product.details.map((d, i) => (
                <div
                  key={i}
                  className={`flex gap-6 px-6 py-4 ${i > 0 ? 'border-t border-divider' : ''}`}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted w-20 shrink-0 pt-0.5">
                    {d.label}
                  </span>
                  <span className="text-sm text-ink leading-relaxed">{d.value}</span>
                </div>
              ))}
            </div>

            {/* Shipping badges */}
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-lg">
              {[
                { Icon: Truck, label: '48-hr dispatch' },
                { Icon: RefreshCw, label: '7-day exchange' },
                { Icon: BadgeCheck, label: 'Quality-backed' },
              ].map(({ Icon, label }, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 bg-white border border-divider rounded-2xl px-3 py-4 text-center"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary">
                    <Icon className="h-4 w-4 text-deep" strokeWidth={2.2} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        <section className="mt-20 sm:mt-28">
          <div className="flex items-end justify-between gap-6 mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight uppercase">
              More from the drop
            </h2>
            <Link
              to="/#shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/70 hover:text-ink transition lift-on-hover shrink-0"
            >
              View all
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/product/${p.slug}`}
                className="group relative rounded-4xl overflow-hidden border border-divider bg-white hover:border-ink/40 transition-colors duration-500"
              >
                <div className="relative h-52 overflow-hidden bg-deep">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest text-deep bg-primary px-2.5 py-1 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-base leading-tight uppercase">
                      {p.name}
                    </h3>
                    <p className="text-muted text-sm mt-1 font-mono">{p.price}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-ink/30 group-hover:text-ink group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer strip */}
      <footer className="border-t border-divider mt-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BrandMark />
            <span className="font-display font-bold uppercase">Vanta Supply</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted text-xs font-mono">
            <Link to="/privacy" className="hover:text-ink transition">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-ink transition">Terms of Service</Link>
            <span>© 2026 VANTA Supply</span>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes pd-fade {
          from { opacity: 0; transform: scale(1.02); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  )
}
