// Verified against the official site: cultreboat.com (home, /social-scroll, /about-us, /design).
export const SITE = {
  name: 'Cultre Boat',
  url: (import.meta.env.VITE_SITE_URL || 'https://www.cultreboat.com').replace(/\/$/, ''),
  email: 'sanya@cultreboat.com',
  location: 'New Delhi, India',
  social: {
    instagram: 'https://www.instagram.com/cultreboat/',
    linkedin: 'https://www.linkedin.com/company/cultre-boat/',
    facebook: 'https://www.facebook.com/profile.php?id=100016109957685',
  },
};

export const NAV = [
  { to: '/work', label: 'Work' },
  { to: '/social', label: 'Social' },
  { to: '/design', label: 'Design' },
  { to: '/pr-collaborations', label: 'Collaborations' },
  { to: '/about', label: 'About' },
];

// Client names exactly as listed on https://www.cultreboat.com/social-scroll.
// The category of each client is NOT published as text on that page, so `categories` is empty
// until someone confirms it. Add e.g. categories: ['Fashion'] to enable the filters on /social.
const names = [
  '52 North Realty', 'Aashima Behl', 'Amayra by Bagrecha Gems', 'Amiraah', 'Blister Hand', 'Buta',
  'Dayal Opticals', 'Devans Coffee', 'Dhartii', 'Diviya Kapoor', 'Dmodot', 'Ebisu', 'Everest Base Camp',
  'Fashionably Pernia', 'Gaon Restaurants', 'Gazal Gupta', 'Gur Organics', 'Healix', 'Intiki',
  'Kalista Studio', 'Kelby Huston', 'Koe Beauty', 'Kritika Dawar', 'Liz Paul', 'Love to Bag',
  'Luxury Ampersand Frolics Group', 'Masala Synergy', 'Miri Kiri', 'Nidhika Shekhar', 'Nupur Gulati',
  'Oddcat', 'Okami', 'Pankhuri Jain', 'Pernia’s Pop-Up Shop', 'Picture Time', 'Poppy Paro',
  'Rasaiem Luxuury', 'Sahibba K Anand', 'Samatvam by Anjali Bhaskar', 'Sewtable Clothing',
  'Shaadi Ka Ladoo', 'Shakuntlam Xclusif', 'Supria Munjal', 'Tania Israni', 'Tarini Vij', 'Taruna Seth',
  'The Belgian Fries Co', 'The Box Boutique', 'The Monk', 'Vasansi Jaipur', 'Waby Saby', 'Zevar by Geeta',
];
export const CLIENTS = names.map((name) => ({ name, categories: [] }));
export const SOCIAL_CATEGORIES = ['Fashion', 'Accessories', 'Lifestyle', 'Beauty', 'Food', 'Decor/Home', 'Creators'];

export const PROCESS = [
  { title: 'Discover', text: 'We listen first: your brand, your audience and the story only you can tell.' },
  { title: 'Think', text: 'Strategy and identity take shape: positioning, tone of voice and a visual direction with a clear point of view.' },
  { title: 'Create', text: 'Design, content and campaigns come to life across media, all drawn from one connected system.' },
  { title: 'Launch', text: 'We take it public, then keep building with content, creators and creative consultancy that grow with you.' },
];

// Official assets, downloaded locally by `npm run assets`.
export const IMAGES = {
  hero: ['/media/kalki.webp', '/media/fashion-photography.webp', '/media/product-photography.webp'],
  bts: [
    { src: '/media/bts-1.jpg', alt: 'Behind the scenes at a Cultre Boat shoot' },
    { src: '/media/bts-2.jpg', alt: 'Behind the scenes at a Cultre Boat shoot, second frame' },
    { src: '/media/bts-3.jpg', alt: 'Behind the scenes during the Liz Paul shoot' },
  ],
  visual: [{ src: '/media/visual-vocabulary-1.webp', alt: 'Visual vocabulary design, first spread' }, { src: '/media/visual-vocabulary-2.webp', alt: 'Visual vocabulary design, second spread' }],
  print: [{ src: '/media/print-1.webp', alt: 'Print design, first piece' }, { src: '/media/print-2.webp', alt: 'Print design, second piece' }],
  identity: [
    { src: '/media/traditional-fashion.webp', alt: 'Traditional fashion design' },
    { src: '/media/gur-organics.webp', alt: 'Gur Organics campaign design' },
    { src: '/media/fashion-photography.webp', alt: 'Fashion photography' },
  ],
  direction: [{ src: '/media/kalki.webp', alt: 'Kalki Fashion creative direction' }, { src: '/media/product-photography.webp', alt: 'Product photography' }],
  mailers: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ src: `/media/mailer-${n}.webp`, alt: `Mailer design ${n}` })),
};
