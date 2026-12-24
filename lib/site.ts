import {
  Droplets,
  Landmark,
  HandHeart,
  Wheat,
  Users,
  HardHat,
  type LucideIcon,
} from 'lucide-react'

export const company = {
  name: 'LADY FATMA PROPERTIES',
  shortName: 'Lady Fatma Properties',
  tagline: 'Serving Humanity. Building Hope. Creating Lasting Impact.',
  descriptor: 'Construction and Borehole Drilling Services',
  location: 'Malindi, Kenya',
  phone: '+254 712 034 810',
  phoneHref: 'tel:+254712034810',
  email: 'ladyfatma394@gmail.com',
  whatsapp: 'https://wa.me/254712034810',
  languages: ['Arabic', 'English', 'Turkish'],
}

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Our Projects', href: '/projects' },
  { label: 'Our Impact', href: '/impact' },
  { label: 'Contact', href: '/contact' },
]

export type Service = {
  slug: string
  number: string
  title: string
  description: string
  details: string
  items: string[]
  image: string
  innerImages?: string[]
  icon: LucideIcon
}

export const services: Service[] = [
  {
    slug: 'water-wells',
    number: '01',
    title: 'Water Well Construction',
    description:
      'Reliable water infrastructure solutions designed to provide communities with sustainable access to clean water.',
    details:
      'From site assessment to the first flow of water, we construct wells suited to each location. Our teams deliver both traditional hand-dug wells and machine-drilled boreholes, and complete them with pumping systems powered by solar or mains electricity so communities can rely on them for years.',
    items: [
      'Hand-dug water wells',
      'Machine-drilled water wells',
      'Solar-powered water systems',
      'Electric water supply systems',
    ],
    image: '/images/well-350-drilling.jpg',
    icon: Droplets,
  },
  {
    slug: 'mosque-madrasa',
    number: '02',
    title: 'Mosque & Madrasa Projects',
    description:
      'Supporting the development of places of worship and Islamic educational institutions that strengthen communities.',
    details:
      'We support the construction and development of mosques and madrasas, and provide the essential facilities that make them usable every day — from ablution areas and water points to classrooms that serve Muslim communities.',
    items: [
      'Mosque construction support',
      'Madrasa development',
      'Essential community facilities',
    ],
    image: '/images/mosque-1.jpg',
    innerImages: ['/images/mosque-2.jpg', '/images/mosque-3.jpg'],
    icon: Landmark,
  },
  {
    slug: 'food-programs',
    number: '03',
    title: 'Food Distribution & Feeding Programs',
    description:
      'Providing food assistance and organizing community feeding initiatives for vulnerable families.',
    details:
      'We prepare and distribute meals to poor and vulnerable families, organize community feeding programs, and coordinate food assistance during Ramadan and other charitable occasions, including Iftar and Sadaqah distributions.',
    items: [
      'Community food distribution',
      'Ramadan food programs',
      'Iftar and Sadaqah distributions',
    ],
    image: '/images/food-distribution-1.jpg',
    innerImages: [
      '/images/food-distribution-1.jpg',
      '/images/food-distribution-2.jpg',
      '/images/food-distribution-3.jpg',
    ],
    icon: Wheat,
  },
  {
    slug: 'qurbani',
    number: '04',
    title: 'Qurbani & Animal Sacrifice',
    description:
      'Organizing charitable Qurbani initiatives and distributing sacrificial meat to families in need.',
    details:
      'We sacrifice sheep, goats and cattle on behalf of donors, organize Eid al-Adha Qurbani projects, and distribute fresh sacrificial meat to poor and needy families in disadvantaged communities.',
    items: [
      'Sheep, goat, and cattle Qurbani',
      'Eid al-Adha initiatives',
      'Meat distribution programs',
    ],
    image: '/images/qurbani-program.jpg',
    innerImages: [
      '/images/qurbani-program.jpg',
      '/images/qurbani-2.jpg',
      '/images/qurbani-3.jpg',
      '/images/qurbani-4.jpg',
    ],
    icon: HandHeart,
  },
  {
    slug: 'humanitarian',
    number: '05',
    title: 'Humanitarian & Community Support',
    description:
      'Working alongside local communities to support vulnerable families and create lasting positive change.',
    details:
      'We support orphans and vulnerable families, organize charitable activities for communities in need, and work with local leaders to identify genuine community needs before any project begins.',
    items: [
      'Orphan and family support',
      'Community assistance',
      'Charitable initiatives',
    ],
    image: '/images/humanitarian-community.jpg',
    innerImages: ['/images/humanitarian-community.jpg', '/images/water-pouring-joy.jpg'],
    icon: Users,
  },
  {
    slug: 'construction',
    number: '06',
    title: 'Construction & Engineering',
    description:
      'Professional construction services focused on quality, planning, reliability, and exceptional project delivery.',
    details:
      'We offer general contracting, construction management, design-build, and preconstruction planning services for projects of all sizes — with a focus on unique housing themes, quality homes, and timely delivery.',
    items: [
      'General contracting',
      'Construction management',
      'Design-build',
      'Preconstruction planning',
    ],
    image: '/images/well-352-site.jpg',
    icon: HardHat,
  },
]

export const projectCategories = [
  'All',
  'Borehole Projects',
  'Completed Water Wells',
  'Mosque & Madrasa Projects',
  'Food Distribution',
  'Humanitarian Programs',
] as const

export type ProjectCategory = Exclude<(typeof projectCategories)[number], 'All'>

export type Project = {
  slug: string
  title: string
  category: ProjectCategory
  status: 'Ongoing' | 'Producing Water' | 'Completed' | 'Program'
  summary: string
  description: string
  cover: string
  innerCover?: string
  gallery: string[]
}

export const projects: Project[] = [
  {
    slug: 'borehole-drilling-operations',
    title: 'Borehole Drilling Operations',
    category: 'Borehole Projects',
    status: 'Ongoing',
    summary: 'Machine drilling underway with our borehole rig system.',
    description:
      'Our drilling teams operate machine borehole systems to reach reliable groundwater. Each site is surveyed, drilled, cased, and tested before the water system is installed.',
    cover: '/images/well-346-drilling.jpg',
    gallery: [
      '/images/well-346-drilling.jpg',
      '/images/well-337-drilling.jpg',
      '/images/well-350-drilling.jpg',
      '/images/well-346-rig-check.jpg',
      '/images/well-352-rig.jpg',
    ],
  },
  {
    slug: 'community-water-supply',
    title: 'Community Water Supply Projects',
    category: 'Completed Water Wells',
    status: 'Producing Water',
    summary: 'Boreholes producing water for the surrounding community.',
    description:
      'Completed boreholes fitted with tanks, taps, and pumping systems so families can collect clean water close to home.',
    cover: '/images/water-pouring-joy.jpg',
    gallery: [
      '/images/water-pouring-joy.jpg',
      '/images/humanitarian-community.jpg',
      '/images/well-337-equipment.jpg',
    ],
  },
  {
    slug: 'completed-borehole-installations',
    title: 'Completed Borehole Installations',
    category: 'Borehole Projects',
    status: 'Completed',
    summary: 'Finished installations handed over and in daily use.',
    description:
      'Completed borehole installations, including casing, pump fitting, and the surface works needed for safe, everyday use.',
    cover: '/images/well-346-pump.jpg',
    gallery: [
      '/images/well-346-pump.jpg',
      '/images/well-346-wiring.jpg',
      '/images/well-337-equipment.jpg',
      '/images/well-352-site.jpg',
    ],
  },
  {
    slug: 'mosque-madrasa-development',
    title: 'Mosque & Madrasa Development',
    category: 'Mosque & Madrasa Projects',
    status: 'Ongoing',
    summary: 'Places of worship and learning for Muslim communities.',
    description:
      'Supporting mosque construction and madrasa development with the essential facilities communities need to gather, pray, and learn.',
    cover: '/images/mosque-1.jpg',
    innerCover: '/images/mosque-2.jpg',
    gallery: [
      '/images/mosque-2.jpg',
      '/images/mosque-3.jpg',
      '/images/mosque-1.jpg',
      '/images/shadirvan-children.jpg',
      '/images/shadirvan-groundbreaking.jpg',
    ],
  },
  {
    slug: 'food-distribution-programs',
    title: 'Food Distribution Programs',
    category: 'Food Distribution',
    status: 'Program',
    summary: 'Meals and food packages for vulnerable families.',
    description:
      'Our food programme prepares and distributes meals and food packages, including Ramadan, Iftar, and Sadaqah distributions.',
    cover: '/images/food-distribution-1.jpg',
    innerCover: '/images/food-distribution-2.jpg',
    gallery: [
      '/images/food-distribution-1.jpg',
      '/images/food-distribution-2.jpg',
      '/images/food-distribution-3.jpg',
      '/images/qurbani-program.jpg',
      '/images/qurbani-2.jpg',
      '/images/qurbani-3.jpg',
      '/images/qurbani-4.jpg',
    ],
  },
  {
    slug: 'community-humanitarian-initiatives',
    title: 'Community Humanitarian Initiatives',
    category: 'Humanitarian Programs',
    status: 'Program',
    summary: 'Support for orphans, families, and communities in need.',
    description:
      'Working with local leaders to identify genuine needs, we support orphans and vulnerable families and organize Qurbani and other charitable activities.',
    cover: '/images/humanitarian-community.jpg',
    innerCover: '/images/water-pouring-joy.jpg',
    gallery: [
      '/images/humanitarian-community.jpg',
      '/images/water-pouring-joy.jpg',
      '/images/shadirvan-groundbreaking.jpg',
      '/images/qurbani-program.jpg',
    ],
  },
]

/**
 * Replace `value` with a verified figure to show it with an animated counter.
 * While `value` is null the site displays the stat as awaiting verification.
 */
export const stats: { label: string; value: number | null; suffix?: string }[] = [
  { label: 'Water Projects', value: null, suffix: '+' },
  { label: 'Completed Projects', value: null, suffix: '+' },
  { label: 'Communities Supported', value: null, suffix: '+' },
  { label: 'Years of Experience', value: null },
]

export const values = [
  { title: 'Professionalism', text: 'Qualified teams who take pride in doing the job properly.' },
  { title: 'Honesty', text: 'Clear, truthful communication with every client and donor.' },
  { title: 'Transparency', text: 'Contributions reach their intended beneficiaries.' },
  { title: 'Quality Services', text: 'Careful execution and attention to detail on every site.' },
]

export const mission =
  'To provide unique themes and quality homes to our clients while delivering projects on time and maintaining high standards of service.'

export const vision =
  'To become a leading company in service delivery, unique housing themes, construction, and community development.'
