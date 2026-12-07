import type { ImageMetadata } from 'astro';

import austin from '../assets/images/austin-distel.jpg';
import christina from '../assets/images/christina-wocin.jpg';
import joachim from '../assets/images/joachim-thiele.jpg';
import victor from '../assets/images/victor-quiroga.jpg';
import sarah from '../assets/images/testimonial-sarah.jpg';
import blogSmallBusiness from '../assets/images/blog-small-business.jpg';
import blogEmployment from '../assets/images/blog-employment.jpg';
import blogProperty from '../assets/images/blog-property-dispute.jpg';
import blogDivorce from '../assets/images/blog-divorce.jpg';
import blogContracts from '../assets/images/blog-contracts.jpg';
import blogIp from '../assets/images/blog-ip-law.jpg';

export const site = {
  name: 'yourlawyer',
  tagline:
    'We stand by your side, providing expert legal guidance and unwavering support to protect your rights and ensure justice is served',
  phones: ['+021 000309', '+021 000309'],
  emails: ['yourlawyer@gmail.com', 'support@gmail.com'],
  address: ['Jl. Medan Merdeka Selatan', 'No.8-9 Jakarta, DKI Jakarta'],
  hours: 'Monday - Friday : 9:00 AM - 4:00 PM',
  socials: [
    { name: 'Facebook', icon: 'fb', href: '#' },
    { name: 'X (Twitter)', icon: 'x', href: '#' },
    { name: 'Instagram', icon: 'ig', href: '#' },
    { name: 'LinkedIn', icon: 'li', href: '#' },
  ],
};

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Blog', href: '#blog' },
  { label: 'About', href: '#team' },
];

export interface Service {
  title: string;
  icon: string;
  items: string[];
  featured?: boolean;
}

export const services: Service[] = [
  {
    title: 'Litigation and Dispute Resolution',
    icon: 'faLegal',
    items: [
      'Legal representation in court.',
      'Civil, criminal, and commercial litigation.',
      'Mediation and arbitration services.',
    ],
  },
  {
    title: 'Corporate and Business Law',
    icon: 'handshake',
    featured: true,
    items: [
      'Drafting and reviewing contracts.',
      'Corporate compliance and governance.',
      'Mergers, acquisitions, and business restructuring.',
    ],
  },
  {
    title: 'Family Law',
    icon: 'family',
    items: [
      'Divorce and child custody.',
      'Prenuptial agreements.',
      'Estate planning and inheritance matters.',
    ],
  },
  {
    title: 'Employment and Labor Law',
    icon: 'people',
    items: [
      'Workplace disputes and wrongful termination.',
      'Employment contracts and policies.',
      'Labor union negotiations.',
    ],
  },
  {
    title: 'Intellectual Property Law',
    icon: 'home',
    items: [
      'Trademark and copyright registration.',
      'IP infringement cases.',
      'Licensing and patent agreements.',
    ],
  },
  {
    title: 'Real Estate and Property Law',
    icon: 'villa',
    items: [
      'Property transactions and contracts.',
      'Land disputes and zoning issues.',
      'Lease agreements and tenant rights.',
    ],
  },
  {
    title: 'Human Rights and Advocacy',
    icon: 'legalMdi',
    items: [
      'Legal aid for marginalized communities.',
      'Protection of fundamental rights.',
      'Representation in public interest litigation.',
    ],
  },
  {
    title: 'Taxation and Financial Law',
    icon: 'villa',
    items: [
      'Tax compliance and disputes.',
      'Financial regulations and audits.',
      'Tax planning for individuals and businesses.',
    ],
  },
];

export const footerServices = [
  'Litigation and Dispute Resolution',
  'Real Estate and Property Law',
  'Human Rights and Advocacy',
  'Taxation and Financial Law',
  'Immigration Law',
];

export interface Lawyer {
  name: string;
  role: string;
  image: ImageMetadata;
  /** CSS object-position matching the crop used in the Figma design */
  position?: string;
}

export const lawyers: Lawyer[] = [
  { name: 'Austin Distel', role: 'Family Lawyer', image: austin },
  { name: 'Christina Wocin', role: 'Intellectual Property Law', image: christina, position: '55% 30%' },
  { name: 'Joachim Thiele', role: 'Human Rights and Advocacy', image: joachim, position: 'center top' },
  { name: 'Victor Quiroga', role: 'Real Estate and Property Law', image: victor },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: ImageMetadata;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'The team provided exceptional legal guidance for our business restructuring. Their professionalism and attention to detail gave us the confidence to move forward seamlessly. Truly a partner we can rely on!',
    name: 'Sarah',
    role: 'Manager Director',
    image: sarah,
  },
];

export interface Post {
  date: string;
  category: string;
  title: string;
  image: ImageMetadata;
  href: string;
  featured?: boolean;
}

export const posts: Post[] = [
  { date: '28 Dec 2024', category: 'Business Case', title: '5 Legal Tips Every Small Business Owner Should Know', image: blogSmallBusiness, href: '#' },
  { date: '10 Dec 2024', category: 'Employment Case', title: 'Understanding Your Rights: A Guide to Employment Law', image: blogEmployment, href: '#', featured: true },
  { date: '20 Nov 2024', category: 'Property Case', title: 'What to Do If You’re Facing a Property Dispute', image: blogProperty, href: '#' },
  { date: '11 Nov 2024', category: 'Business Case', title: 'Navigating Divorce: Legal Advice for a Smooth Process', image: blogDivorce, href: '#' },
  { date: '23 Oct 2024', category: 'Contract Case', title: 'Top 3 Mistakes to Avoid in Contract Agreements', image: blogContracts, href: '#' },
  { date: '10 Oct 2024', category: 'Property Case', title: 'Recent Changes in Intellectual Property Law: What You Need to Know', image: blogIp, href: '#' },
];

export const faqs = [
  {
    q: 'What types of legal services do you provide?',
    a: 'We offer services in various legal areas, including family law, business law, property law, intellectual property, and litigation.',
  },
  // NOTE: The Figma design only includes the answer to the first question.
  // The answers below are placeholders — replace them with the firm's real answers.
  {
    q: 'How can I schedule a consultation with your legal team?',
    a: 'You can schedule a consultation by calling us, sending an email, or using the “Schedule a Consultation” button at the top of this page.',
  },
  {
    q: 'Do you offer free initial consultations?',
    a: 'Please contact our office to learn about our current consultation options and availability.',
  },
  {
    q: 'What are your typical fees for legal services?',
    a: 'Fees depend on the type and complexity of your case. We will explain our fee structure clearly during your consultation.',
  },
  {
    q: 'Do you handle cases outside the city or internationally?',
    a: 'Please get in touch with the details of your matter and we will let you know how we can help.',
  },
];
