import {
  UtensilsIcon,
  BriefcaseIcon,
  StoreIcon,
  UserCheckIcon,
  CompassIcon,
} from 'lucide-react'

export const PROMPT_EXAMPLES = [
  'a cafe website',
  'a portfolio',
  'a local shop site',
  'my personal brand page',
  'a boutique restaurant site',
  'a consulting portfolio',
]

export const BUILD_MODES = [
  {
    id: 'cafe',
    label: 'Cafe & Restaurant',
    icon: UtensilsIcon,
    template:
      'Create a warm, welcoming website for an artisan cafe with menu, operating hours, location details, and table booking CTA.',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    icon: BriefcaseIcon,
    template:
      'Create a sleek personal portfolio featuring a work showcase grid, skills summary, about section, and contact form.',
  },
  {
    id: 'local-shop',
    label: 'Local Business',
    icon: StoreIcon,
    template:
      'Create a clean website for a local shop featuring products & services list, store address, opening hours, and WhatsApp chat link.',
  },
  {
    id: 'personal-brand',
    label: 'Personal Brand',
    icon: UserCheckIcon,
    template:
      'Create an engaging personal brand website with bio, featured highlights, social proof, and booking inquiry section.',
  },
  {
    id: 'services',
    label: 'Services & Studio',
    icon: CompassIcon,
    template:
      'Create a professional services site featuring service packages, client testimonials, FAQ accordion, and consultation request CTA.',
  },
]

