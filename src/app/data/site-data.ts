export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface HeroSlide {
  image: string;
  position?: string;
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
}

export interface Product {
  name: string;
  image: string;
  category: string;
}

export interface Solution {
  icon: string;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  {
    label: 'Products',
    href: '#products',
    children: [
      { label: 'Wired Headsets', href: '#products' },
      { label: 'Adaptor', href: '#products' },
      { label: 'Accessories', href: '#products' },
    ],
  },
  {
    label: 'Solutions',
    href: '#solutions',
    children: [
      { label: 'Unified Communications', href: '#solutions' },
      { label: 'IP PBX / SIP Server', href: '#solutions' },
      { label: 'IP / Digital / SIP Phones', href: '#solutions' },
      { label: 'AV Integration', href: '#solutions' },
      { label: 'Network Infrastructure', href: '#solutions' },
    ],
  },
  { label: 'Alliances', href: '#partners' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: 'images/hero-1.jpg',
    position: 'center',
    tag: 'Enterprise Grade',
    title: 'Total Solutions in Enterprise Communications',
    subtitle: 'Customised, comprehensive communication & IT solutions under one roof.',
    cta: 'Explore Solutions',
  },
  {
    image: 'images/hero-2.jpg',
    position: 'center top',
    tag: 'AV Integration',
    title: 'Boardroom & Conference Excellence',
    subtitle: 'Audio/video conferencing, LED displays, and digital signage for modern workspaces.',
    cta: 'View AV Solutions',
  },
  {
    image: 'images/hero-3.jpg',
    position: 'center',
    tag: 'Voice Solutions',
    title: 'Power Your Virtual Era',
    subtitle: 'IP PBX, SIP servers, and unified communications built for scale.',
    cta: 'Discover Voice Tech',
  },
];

export const STATS: Stat[] = [
  { value: 7, suffix: '+', label: 'Years of Excellence' },
  { value: 5, suffix: '', label: 'Offices Nationwide' },
  { value: 1000, suffix: '+', label: 'Satisfied Customers' },
  { value: 6, suffix: '', label: 'World-Class Brands' },
];

export const SOLUTIONS: Solution[] = [
  {
    icon: '🎧',
    title: 'Wired Headsets',
    description: 'Premium Voix headsets with noise cancellation for call centers and enterprises.',
  },
  {
    icon: '📞',
    title: 'Voice Solutions',
    description: 'Unified communications, IP PBX, SIP phones, and hospitality solutions.',
  },
  {
    icon: '🖥️',
    title: 'AV Integration',
    description: 'Boardroom setups, video conferencing, LED walls, and digital signage.',
  },
  {
    icon: '🔒',
    title: 'Network & Security',
    description: 'Structured cabling, surveillance, WiFi, and data center solutions.',
  },
];

export const PRODUCTS: Product[] = [
  {
    name: 'Voix910 Monaural Noise Cancelling Headset',
    image: 'images/product-1.jpg',
    category: 'Monaural',
  },
  {
    name: 'Voix940 Pro Wideband Noise Cancelling Headset',
    image: 'images/product-2.jpg',
    category: 'Pro Series',
  },
  {
    name: 'Voix930 Pro Wideband Monaural Headset',
    image: 'images/product-3.jpg',
    category: 'Pro Series',
  },
  {
    name: 'Voix920 Binaural Noise Cancelling Headset',
    image: 'images/product-4.jpg',
    category: 'Binaural',
  },
];

export const PARTNERS = ['AVAYA', 'NEC', 'POLYCOM', 'VOIX', 'CISCO', 'HONEYWELL'];
