/* ----------------------------------------------------------------
   Shared store data — products, contact, WhatsApp helper
---------------------------------------------------------------- */
export const WA_NUMBER = '60123456789' // placeholder — replace with real WhatsApp number
export const WA_DISPLAY = '+60 12-345 6789'
export const EMAIL = 'lucaskhor18@gmail.com'
export const IG_HANDLE = '@vanta.supply'

export const waLink = (item) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    item ? `Hi VANTA! I'd like to order: ${item}` : 'Hi VANTA! I have a question about the drop.'
  )}`

export const PRODUCTS = [
  {
    slug: 'oversized-tee-cement',
    name: 'Oversized Tee — Cement',
    price: 'RM 89',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'The tee that started VANTA. Boxy, dropped shoulders, cement-wash grey with the volt V hit small on the chest. Heavyweight enough to hold its shape, soft enough to live in.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2X', '3X'],
    run: 'Drop 07 · numbered run of 50',
    details: [
      { label: 'Fabric', value: '240gsm combed cotton, enzyme washed' },
      { label: 'Fit', value: 'Oversized, boxy — size down for a regular fit' },
      { label: 'Print', value: 'Water-based screen print, wash-tested' },
      { label: 'Care', value: 'Cold wash, inside out, hang dry' },
    ],
  },
  {
    slug: 'heavy-hoodie-onyx',
    name: 'Heavy Hoodie — Onyx',
    price: 'RM 159',
    tag: '450gsm',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1509942774463-acf339cf87d5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'A hoodie with actual weight to it. 450gsm brushed fleece, double-layer hood, hidden phone pocket. Onyx black with tonal embroidery — loud fit, quiet flex.',
    sizes: ['S', 'M', 'L', 'XL', '2X'],
    run: 'Drop 07 · numbered run of 36',
    details: [
      { label: 'Fabric', value: '450gsm brushed-back fleece, pre-shrunk' },
      { label: 'Fit', value: 'Relaxed, slightly cropped body, roomy hood' },
      { label: 'Hardware', value: 'Flat drawcords, hidden zip phone pocket' },
      { label: 'Care', value: 'Cold wash, no tumble dry' },
    ],
  },
  {
    slug: 'snapback-volt',
    name: 'Snapback — Volt Logo',
    price: 'RM 69',
    tag: 'One size',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'Structured six-panel snapback in black with the volt V embroidered dead-centre. Flat brim, adjustable snap — fits everyone from day one.',
    sizes: ['One size'],
    run: 'Core line · restocked seasonally',
    details: [
      { label: 'Build', value: 'Six-panel, structured crown, flat brim' },
      { label: 'Logo', value: '3D volt embroidery, tonal rear hit' },
      { label: 'Closure', value: 'Classic snapback, one size fits most' },
      { label: 'Care', value: 'Spot clean only' },
    ],
  },
  {
    slug: 'canvas-tote-blackout',
    name: 'Canvas Tote — Blackout',
    price: 'RM 59',
    tag: 'Everyday',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'All-black 12oz canvas tote with reinforced straps and an inner zip pocket. Carries a laptop, a hoodie and your groceries without complaining.',
    sizes: ['One size'],
    run: 'Core line · restocked seasonally',
    details: [
      { label: 'Fabric', value: '12oz cotton canvas, blackout dye' },
      { label: 'Size', value: '38 × 40 cm, 10 cm gusset' },
      { label: 'Extras', value: 'Inner zip pocket, reinforced handles' },
      { label: 'Care', value: 'Cold machine wash, air dry' },
    ],
  },
  {
    slug: 'crew-socks-3pack',
    name: 'Crew Socks — 3 Pack',
    price: 'RM 39',
    tag: 'Combed cotton',
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'Three pairs of ribbed crew socks — black, cement and volt. Combed cotton with a cushioned sole and the V knitted at the cuff.',
    sizes: ['UK 6–8', 'UK 9–11'],
    run: 'Core line · restocked seasonally',
    details: [
      { label: 'Fabric', value: '80% combed cotton, 17% nylon, 3% spandex' },
      { label: 'Build', value: 'Ribbed cuff, cushioned sole, seamless toe' },
      { label: 'Pack', value: '1× black, 1× cement, 1× volt' },
      { label: 'Care', value: 'Machine wash warm' },
    ],
  },
  {
    slug: 'chain-sterling',
    name: 'Chain — Sterling',
    price: 'RM 79',
    tag: 'Accessories',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    ],
    blurb:
      'A 3mm sterling-silver curb chain, 50cm, with a laser-etched V on the clasp. Subtle by day, sharp under lights — the quiet piece in a loud fit.',
    sizes: ['50 cm'],
    run: 'Drop 07 · numbered run of 24',
    details: [
      { label: 'Metal', value: '925 sterling silver, rhodium finish' },
      { label: 'Spec', value: '3mm curb link, 50cm, lobster clasp' },
      { label: 'Extras', value: 'Etched V clasp, kraft jewelry box' },
      { label: 'Care', value: 'Wipe with soft cloth, keep dry' },
    ],
  },
]
