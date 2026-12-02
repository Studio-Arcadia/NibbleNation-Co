// Site facts and per-page search metadata. Only facts the site already states; missing ones are
// TODO(owner) and are left out of the page and the structured data rather than guessed.
import { menuData } from './menu.js'

export const SITE = {
  name: 'Nibble Nation',
  // TODO(owner): change if the site moves to its own domain (also public/robots.txt and scripts/indexnow.mjs).
  url: 'https://nibble-nation-co.vercel.app',
  phone: '+233247103037',
  phoneDisplay: '0247103037',
  whatsapp: 'https://wa.me/233247103037',
  snapchat: ['ella.xion', 'joihr2020'],
  address: {
    streetAddress: 'Pentagon Hostel, Block A, University of Ghana',
    addressLocality: 'Legon, Accra',
    addressRegion: 'Greater Accra',
    addressCountry: 'GH',
  },
  /** Every day, 8 am – 5 pm (owner, 2026-12-02). No Instagram; no delivery fee to show. */
  hours: { opens: '08:00', closes: '17:00', display: 'Every day, 8 am – 5 pm' },
  logo: '/logo.png',
  /** The studio that built and looks after the site. */
  builtBy: { name: 'Arcadia Studio', url: 'https://co.studioarcadia.dev' },
}

/** Every page: path, <title>, meta description, breadcrumb name. Titles and descriptions are the site's existing ones. */
export const PAGES = [
  {
    path: '/',
    name: 'Home',
    title: 'Nibble Nation | Fresh Juices & Crispy Treats',
    description:
      'Fresh handcrafted juices and crispy treats at the University of Ghana (Pentagon Hostel). Order via WhatsApp for quick campus delivery.',
    sources: ['src/pages/Home.jsx'],
  },
  {
    path: '/about',
    name: 'About',
    title: 'About | Nibble Nation',
    description: 'Our story — a student-run venture bringing fresh juices and crispy treats to campus.',
    sources: ['src/pages/About.jsx'],
  },
  {
    path: '/menu',
    name: 'Menu',
    title: 'Menu | Nibble Nation',
    description: 'Explore our juices, treats, and specials — crafted fresh and packed with bold flavours.',
    sources: ['src/pages/Menu.jsx', 'src/content/menu.js'],
  },
  {
    path: '/contact',
    name: 'Contact',
    title: 'Contact | Nibble Nation',
    description: 'Call, WhatsApp, or send a message to place an order or ask a question.',
    sources: ['src/pages/Contact.jsx'],
  },
]

export const pageFor = (path) => PAGES.find((p) => p.path === path) ?? PAGES[0]
export const absolute = (path) => `${SITE.url}${path === '/' ? '/' : path}`

const sizeOffer = (price, size) => ({
  '@type': 'Offer',
  price: String(price),
  priceCurrency: 'GHS',
  eligibleQuantity: { '@type': 'QuantitativeValue', value: size, unitCode: 'MLT' },
})

function menuItem(item) {
  const offers = []
  if (item.price350) offers.push(sizeOffer(item.price350, 250))
  if (item.price500) offers.push(sizeOffer(item.price500, 500))
  if (!item.price350 && item.price) offers.push({ '@type': 'Offer', price: String(item.price), priceCurrency: 'GHS' })
  return {
    '@type': 'MenuItem',
    name: item.name,
    description: item.desc,
    ...(offers.length ? { offers } : {}),
  }
}

const SECTIONS = [
  ['juice', 'Juices'],
  ['treat', 'Treats'],
  ['special', 'Specials'],
]

const business = () => ({
  '@type': 'FoodEstablishment',
  '@id': `${SITE.url}/#business`,
  name: SITE.name,
  url: absolute('/'),
  logo: absolute(SITE.logo),
  image: absolute(SITE.logo),
  telephone: SITE.phone,
  priceRange: '₵10–₵30',
  currenciesAccepted: 'GHS',
  address: { '@type': 'PostalAddress', ...SITE.address },
  sameAs: SITE.snapchat.map((handle) => `https://www.snapchat.com/add/${handle}`),
  hasMenu: absolute('/menu'),
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: SITE.hours.opens,
    closes: SITE.hours.closes,
  },
})

const website = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: absolute('/'),
  publisher: { '@id': `${SITE.url}/#business` },
  creator: { '@type': 'Organization', name: SITE.builtBy.name, url: SITE.builtBy.url },
})

/** JSON-LD for one page. FAQPage is left out: the site has no visible questions section to back it. */
export function jsonLd(path) {
  const page = pageFor(path)
  const graph = [business(), website()]
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: page.name, item: absolute(path) },
      ],
    })
  }
  if (path === '/menu') {
    graph.push({
      '@type': 'Menu',
      '@id': `${SITE.url}/menu#menu`,
      name: `${SITE.name} menu`,
      url: absolute('/menu'),
      hasMenuSection: SECTIONS.map(([category, name]) => ({
        '@type': 'MenuSection',
        name,
        hasMenuItem: menuData.filter((i) => i.category === category).map(menuItem),
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** /llms.txt: a plain summary for AI assistants, from the same facts. */
export function llmsTxt() {
  const price = (i) =>
    i.price350 && i.price500
      ? `250 ml ₵${i.price350}, 500 ml ₵${i.price500}`
      : i.price350
        ? `250 ml ₵${i.price350}`
        : i.price
          ? `₵${i.price}`
          : 'price on request'
  return `# ${SITE.name}

> Fresh juices and fried snacks made by two University of Ghana students at Pentagon Hostel, Block A,
> Legon. Orders by WhatsApp (${SITE.whatsapp}) or phone (${SITE.phoneDisplay}), delivered on campus.

## Pages

${PAGES.map((p) => `- [${p.name}](${absolute(p.path)}): ${p.description}`).join('\n')}

## Menu (prices in Ghana cedis)

${menuData.map((i) => `- ${i.name}: ${i.desc} ${price(i)}.`).join('\n')}
- Combo: four samosas and one Pine Fusion, ₵25.

## Contact

- WhatsApp and phone: ${SITE.phoneDisplay} (${SITE.phone})
- Snapchat: ${SITE.snapchat.join(', ')}
- Where: ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, Ghana
- Open: ${SITE.hours.display}

Website built by ${SITE.builtBy.name} (${SITE.builtBy.url}).
`
}

export function sitemap(lastmod = {}) {
  const urls = PAGES.map(
    (p) => `<url><loc>${absolute(p.path)}</loc>${lastmod[p.path] ? `<lastmod>${lastmod[p.path]}</lastmod>` : ''}</url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}
