const R2_BASE = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive'
const R2_PACK = `${R2_BASE}/v0-pack`

export const IMG = {
  logo: `${R2_BASE}/brand/logo-nutralive.png`,
  favicon: `${R2_BASE}/brand/favicon-nutralive.png`,
  banner1: `${R2_BASE}/banners-v3/banner-1-botanical-extracts.webp`,
  banner2: `${R2_BASE}/banners-v3/banner-2-quality-lab.webp`,
  banner3: `${R2_BASE}/banners-v3/banner-3-oem-custom-processing.webp`,
  phycocyanin: `${R2_BASE}/products-v3/phycocyanin/phycocyanin-01.jpg`,
  turmeric: `${R2_BASE}/products-v3/turmeric-curcumin-extract/turmeric-curcumin-extract-01.jpg`,
  tocopherol: `${R2_BASE}/products-v3/d-alpha-tocopherol-1300iu/d-alpha-tocopherol-1300iu-01.jpg`,
  beetroot: `${R2_BASE}/products-v3/beet-root-powder/beet-root-powder-01.jpg`,
  chlorella: `${R2_BASE}/products-v3/chlorella-powder/chlorella-powder-01.jpg`,
  packaging: 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/nutralive/company-v2/packaging-samples/nutralive-packaging-samples-06.jpg',
  labHplc: `${R2_PACK}/rep-lab-hplc.jpg`,
  factory: `${R2_PACK}/rep-factory-cleanroom.jpg`,
  warehouse: `${R2_PACK}/rep-warehouse-drums.jpg`,
  certIso9001: `${R2_BASE}/certs/cert_iso9001_en.jpg`,
  certIso22000: `${R2_BASE}/certs/cert_iso22000_en.jpg`,
  certHaccp: `${R2_BASE}/certs/cert_haccp_en.jpg`,
  certHalal: `${R2_BASE}/certs/cert_halal_p1.jpg`,
  certUsdaNop: `${R2_BASE}/certs/cert_nop_p1.jpg`,
  certFda: `${R2_BASE}/certs/cert_fda_registration.jpg`,
  badgeIso9001: `${R2_BASE}/certs/badge-iso9001.png`,
  badgeIso22000: `${R2_BASE}/certs/badge-iso22000.png`,
  badgeHaccp: `${R2_BASE}/certs/badge-haccp.png`,
  badgeUsdaOrganic: `${R2_BASE}/certs/badge-usda-organic.png`,
  badgeHalal: `${R2_BASE}/certs/badge-halal.png`,
  badgeFda: `${R2_BASE}/certs/badge-fda.png`,
  oemGranulation: `${R2_BASE}/oem/oem-granulation.jpg`,
  oemPremix: `${R2_BASE}/oem/oem-premix.jpg`,
  oemTableting: `${R2_BASE}/oem/oem-tableting.jpg`,
  oemCapsules: `${R2_BASE}/oem/oem-capsules.jpg`,
  oemGallery1: `${R2_BASE}/oem/oem-gallery-1.jpg`,
  oemGallery2: `${R2_BASE}/oem/oem-gallery-2.jpg`,
  aboutStudio: `${R2_BASE}/company-v3/about-botanical-studio.jpg`,
} as const

export const COMPANY = {
  legalName: 'Nutralive Co.,Ltd',
  brand: 'NutraLive',
  tagline: 'Where Health Lives',
  founded: 2019,
  address: 'Unit 2 (Fudi Center), No. 89 Kazimen, Qinhuai District, Nanjing, Jiangsu Province, China',
  phones: [
    { label: '0086 (0)25 5218 3406', href: 'tel:+862552183406' },
    { label: '0086 153 8084 0764', href: 'tel:+8615380840764' },
  ],
  email: 'info@nutraliveingredients.com',
  markets: ['North America', 'South America', 'Europe', 'Africa', 'Asia', 'Oceania'],
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Applications', href: '/applications' },
  { label: 'OEM', href: '/oem' },
  { label: 'Quality', href: '/quality' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
] as const

export const CONTAINER = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8'

export const FAQS = [
  {
    q: 'What are your minimum order quantities?',
    a: 'Standard stock ingredients are available from 25 kg. OEM batches such as granulation, premixes, tablets and capsules start from 500 kg. Tell us your target volume in the inquiry and we will confirm the exact MOQ for the specification you need.',
  },
  {
    q: 'Do you provide samples?',
    a: 'Yes. Free samples are available upon request with the matching COA and specification sheet.',
  },
  {
    q: 'Which documents come with each shipment?',
    a: 'Each lot is supplied with a Certificate of Analysis (COA) and product specification (SPEC). Allergen, GMO, Irradiation, Vegan, BSE/TSE statements, MSDS and flow charts are available on request.',
  },
  {
    q: 'What is your typical lead time?',
    a: 'Typical lead time is 7–10 days for standard items after order confirmation. OEM processing and organic lots are scheduled per project; we confirm the timeline in the quotation.',
  },
  {
    q: 'Can you process ingredients to our own formula?',
    a: 'Yes. NutraLive offers OEM granulation, premix blending, herbal extract tableting and hard capsule filling for food, dietary supplement, cosmetic and pharmaceutical manufacturers. Share your formula, target dosage form and packaging format to start.',
  },
  {
    q: 'Which certifications do you hold?',
    a: 'ISO 9001:2015, ISO 22000:2018, HACCP, Halal (American Halal Foundation), USDA NOP Organic (CERES GmbH) and U.S. FDA Food Facility Registration. View our certificates on the Quality page.',
  },
  {
    q: 'Which markets do you export to?',
    a: 'We supply end-use manufacturers, contract manufacturers, wholesalers and distributors in Europe, the United States, Asia and Southeast Asia.',
  },
] as const
