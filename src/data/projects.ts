import corptalkImage from '../assets/corptalk (1).webp';
import s4Image from '../assets/s4.webp';
import maisonBistroImage from '../assets/maisonbistro.webp';
import developerStationImage from '../assets/ds25.webp';
import zayraImage from '../assets/zayra-banner-image.webp';
import estateFlowImage from '../assets/estateFlow.webp';

export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'CorpTalk',
    category: 'REAL-TIME COMMUNICATION & COLLABORATION PLATFORM',
    description:
      'A full-stack communication workspace featuring real-time messaging, group conversations, voice and video calling, scheduled meetings, screen sharing, and AI-powered communication tools. Designed with comprehensive user management, secure authentication, media sharing, and collaborative features.',
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/CorpTalk',
    liveUrl: 'https://corp-talk-lake.vercel.app/',
    image: corptalkImage,
    tech: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'WebRTC',
      'LiveKit',
      'Cloudinary',
      'Firebase',
      'Tailwind CSS',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Team Communication' },
      { label: 'MESSAGING', value: '1:1 & Group Chat' },
      { label: 'COMMUNICATION', value: 'Voice & Video Calls' },
    ],
  },
  {
    number: '02',
    title: 'S4 Style & Journeys',
    category: 'E-COMMERCE & TRAVEL MANAGEMENT PLATFORM',
    description:
      'A full-stack commerce and travel platform combining fashion products, curated tour packages, and Hajj & Umrah services. Features dynamic product catalogs, package management, customer enquiries, order processing, payment verification, employee management, and a role-based administrative dashboard.',
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/s4',
    liveUrl: 'https://s4-coral.vercel.app/',
    image: s4Image,
    tech: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT Authentication',
      'Cloudinary',
      'Tailwind CSS',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Commerce & Travel' },
      { label: 'MANAGEMENT', value: 'Products & Packages' },
      { label: 'OPERATIONS', value: 'Orders & Sales' },
    ],
  },
  {
    number: '03',
    title: 'Maison Bistro',
    category: 'FULL-STACK RESTAURANT MANAGEMENT SYSTEM',
    description:
      'A comprehensive restaurant management platform designed to streamline restaurant operations through centralized management. Features role-based dashboards, menu management, order processing, table reservations, billing, inventory control, staff administration, financial tracking, and business analytics.',
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/maisonbistro',
    liveUrl: 'https://maisonbistro.vercel.app/',
    image: maisonBistroImage,
    tech: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT Authentication',
      'REST APIs',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Restaurant Operations' },
      { label: 'MANAGEMENT', value: 'Multi-Role Dashboard' },
      { label: 'OPERATIONS', value: 'Orders & Inventory' },
    ],
  },
  {
    number: '04',
    title: 'Zayra',
    category: 'AI-FEATURED FASHION E-COMMERCE PLATFORM',
    description:
      'A full-stack fashion e-commerce platform with a React storefront and Express API. Includes landing, category, product, and collection experiences, public brand pages, and an admin dashboard for secure sign-in, profile management, product creation, inventory options, blog publishing, MongoDB records, and Cloudinary media uploads.',
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/zayra',
    liveUrl: 'https://zayra-iota.vercel.app',
    image: zayraImage,
    tech: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Cloudinary',
    ],
    metrics: [
      { label: 'PLATFORM', value: 'Fashion Commerce' },
      { label: 'STOREFRONT', value: 'Products & Collections' },
      { label: 'MANAGEMENT', value: 'Admin & Media' },
    ],
  },
  {
    number: '05',
    title: 'EstateFlow',
    category: 'REAL ESTATE MANAGEMENT PLATFORM',
    description:
      'A modern Real Estate CRM and property management platform designed to simplify property listings, manage customer inquiries, track leads, organize agent workflows, and streamline real estate business operations through an intuitive dashboard.',
    image: estateFlowImage,
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/estateflow',
    liveUrl: 'https://estateflow-coral.vercel.app',
    tech: [
      'Next.js',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Shadcn UI',
      'Recharts',
      'Lucide React',
      'MongoDB',
    ],
    metrics: [
      { label: 'PROJECT', value: 'EstateFlow' },
      { label: 'PLATFORM', value: 'Real Estate CRM' },
      { label: 'EXPERIENCE', value: 'Property & Lead Management' },
    ],
  },
  {
    number: '06',
    title: 'Developer Station 25',
    category: 'DIGITAL DEVELOPMENT PLATFORM',
    description:
      'A deployed web project built to establish a dedicated digital presence for Developer Station 25, showcasing its identity through a dedicated website experience.',
    githubUrl: 'https://github.com/Sahadat-Hosen-Tuhin/developerstation25',
    liveUrl: 'https://developerstation25.com/',
    image: developerStationImage,
    tech: [
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT Authentication',
      'REST APIs',
    ],
    metrics: [
      { label: 'PROJECT', value: 'Developer Station 25' },
      { label: 'PLATFORM', value: 'Live Website' },
      { label: 'EXPERIENCE', value: 'Web Development' },
    ],
  },
];
