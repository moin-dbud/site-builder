import {
  UtensilsIcon,
  BriefcaseIcon,
  StoreIcon,
  UserCheckIcon,
  CompassIcon,
} from 'lucide-react'

export const PROMPT_EXAMPLES = [
  'Boutique artisan coffee roastery with seasonal tasting menu, studio hours, and table bookings',
  'Minimalist architectural studio portfolio featuring selected works, design philosophy, and inquiry contact',
  'Organic sourdough bakery with daily bake schedule, storefront pickup, and catering request',
  'High-end personal consulting brand with published essays, client case studies, and introductory call booking',
  'Local craft pottery showroom with curated collection gallery, artisan bio, and studio visit reservation',
  'Modern fintech developer platform with API telemetry preview, documentation links, and sandbox signup',
]

export const BUILD_MODES = [
  {
    id: 'cafe',
    label: 'Cafe & Roastery',
    icon: UtensilsIcon,
    systemId: 'warm-organic',
    badge: 'Warm Organic',
    template:
      'Create a warm, welcoming website for an artisan cafe and roastery with daily brew menu, store hours, location details, and a table reservation CTA.',
  },
  {
    id: 'portfolio',
    label: 'Architectural Portfolio',
    icon: BriefcaseIcon,
    systemId: 'bold-editorial',
    badge: 'Bold Editorial',
    template:
      'Create a sleek architectural studio portfolio featuring selected works grid, design philosophy statement, founder profile, and direct inquiry link.',
  },
  {
    id: 'local-shop',
    label: 'Boutique Shop',
    icon: StoreIcon,
    systemId: 'modern-minimal',
    badge: 'Modern Minimal',
    template:
      'Create an uncluttered website for an independent local goods shop featuring product highlights, physical address, opening hours, and direct messaging link.',
  },
  {
    id: 'personal-brand',
    label: 'Personal Brand',
    icon: UserCheckIcon,
    systemId: 'luxury-elegant',
    badge: 'Luxury Elegant',
    template:
      'Create a sophisticated personal brand presence with editorial biography, keynote speaking topics, advisory offerings, and private consultation request.',
  },
  {
    id: 'services',
    label: 'Studio & SaaS',
    icon: CompassIcon,
    systemId: 'dark-tech',
    badge: 'Dark Tech',
    template:
      'Create a high-contrast developer tools or digital services website with interactive feature breakdown, client proof points, and instant signup CTA.',
  },
]

export interface AuthenticDesignSystem {
  id: string
  name: string
  tagline: string
  headingFont: string
  bodyFont: string
  primaryHex: string
  secondaryHex: string
  bgHex: string
  surfaceHex: string
  textHex: string
  radius: string
  keywords: string[]
  sampleHeading: string
  sampleSubtext: string
}

export const AUTHENTIC_DESIGN_SYSTEMS: AuthenticDesignSystem[] = [
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    tagline: 'Asymmetric negative space & restrained slate monochrome',
    headingFont: 'Inter',
    bodyFont: 'Inter',
    primaryHex: '#111111',
    secondaryHex: '#6B6B6B',
    bgHex: '#FFFFFF',
    surfaceHex: '#F7F7F5',
    textHex: '#111111',
    radius: '4px - 8px',
    keywords: ['portfolio', 'agency', 'studio', 'consulting', 'personal'],
    sampleHeading: 'Crafting digital clarity without decorative noise.',
    sampleSubtext: 'Purposeful layouts driven by strict typographic grids and unhurried whitespace.',
  },
  {
    id: 'bold-editorial',
    name: 'Bold Editorial',
    tagline: 'Oversized serif titles & high-contrast crimson accents',
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
    primaryHex: '#000000',
    secondaryHex: '#E8402C',
    bgHex: '#FFFFFF',
    surfaceHex: '#F2F1EC',
    textHex: '#111111',
    radius: '0px sharp edges',
    keywords: ['magazine', 'creative', 'fashion', 'publication', 'news'],
    sampleHeading: 'Typography is the architecture of thought.',
    sampleSubtext: 'Dramatic editorial hierarchy paired with razor-sharp horizontal dividers.',
  },
  {
    id: 'warm-organic',
    name: 'Warm Organic',
    tagline: 'Terracotta, sand, and artisanal Fraunces serifs',
    headingFont: 'Fraunces',
    bodyFont: 'Nunito Sans',
    primaryHex: '#8B5E3C',
    secondaryHex: '#C97B4A',
    bgHex: '#FBF6EF',
    surfaceHex: '#F1E7D8',
    textHex: '#3A2E24',
    radius: '16px - 24px soft curve',
    keywords: ['bakery', 'cafe', 'restaurant', 'wellness', 'florist', 'handmade'],
    sampleHeading: 'Handcrafted daily with honest seasonal ingredients.',
    sampleSubtext: 'Soft, human-centered aesthetics inspired by sunlit morning bakeries and stone hearths.',
  },
  {
    id: 'dark-tech',
    name: 'Dark Tech / SaaS',
    tagline: 'Monospaced telemetry, obsidian planes & cyan indicators',
    headingFont: 'Inter',
    bodyFont: 'JetBrains Mono',
    primaryHex: '#7F77DD',
    secondaryHex: '#2DD4BF',
    bgHex: '#0A0A0A',
    surfaceHex: '#151515',
    textHex: '#F2F2F2',
    radius: '8px - 12px technical',
    keywords: ['saas', 'startup', 'developer', 'api', 'tech', 'software'],
    sampleHeading: 'Zero-latency edge runtime for modern applications.',
    sampleSubtext: 'Built for engineers who value observable telemetry and strict typing.',
  },
  {
    id: 'playful-vibrant',
    name: 'Playful Vibrant',
    tagline: 'Sunburst amber, friendly Baloo curves & energetic warmth',
    headingFont: 'Baloo 2',
    bodyFont: 'Nunito',
    primaryHex: '#FF5A5F',
    secondaryHex: '#FFC64B',
    bgHex: '#FFFFFF',
    surfaceHex: '#FFF6E9',
    textHex: '#1A1A1A',
    radius: '24px+ bouncy pills',
    keywords: ['fun', 'event', 'education', 'kids', 'creative', 'community'],
    sampleHeading: 'Bring joy, curiosity, and vibrant energy to every room.',
    sampleSubtext: 'Warm saturated palettes and tactile pill buttons designed to invite play.',
  },
  {
    id: 'luxury-elegant',
    name: 'Luxury Elegant',
    tagline: 'Champagne gold accents & Cormorant Garamond poise',
    headingFont: 'Cormorant Garamond',
    bodyFont: 'Jost',
    primaryHex: '#1C1C1C',
    secondaryHex: '#C6A15B',
    bgHex: '#0F0F0F',
    surfaceHex: '#1A1A1A',
    textHex: '#EDEDED',
    radius: '0px - 4px refined',
    keywords: ['jewelry', 'hotel', 'real estate', 'luxury', 'boutique', 'wedding'],
    sampleHeading: 'An understated private salon of enduring prestige.',
    sampleSubtext: 'Bespoke hospitality and quiet discretion for discerning international patrons.',
  },
]
