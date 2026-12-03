// Every asset is downloaded from the official Cultre Boat website (URLs taken from the live pages
// /design and /about-us). Nothing here is third-party or stock.
const B = 'https://www.cultreboat.com';
export const ASSETS = [
  // The logo and nautical graphics are supplied by the client and live in client/public/brand (originals: docs/brand-source).
  // Design page
  { url: `${B}/Design/webp/Design-image1.webp`, dest: 'media/traditional-fashion.webp', note: 'Design page: Traditional Fashion Design' },
  { url: `${B}/Design/webp/Design-image2.webp`, dest: 'media/gur-organics.webp', note: 'Design page: Gurorganic Campaign' },
  { url: `${B}/Design/webp/Design-image3-1.webp`, dest: 'media/fashion-photography.webp', note: 'Design page: Fashion Photography' },
  { url: `${B}/Design/webp/Design-image4-1.webp`, dest: 'media/kalki.webp', note: 'Design page: Kalki Fashion' },
  { url: `${B}/Design/webp/img28.webp`, dest: 'media/product-photography.webp', note: 'Design page: Product Photography' },
  { url: `${B}/Design/webp/D_img1.webp`, dest: 'media/visual-vocabulary-1.webp', note: 'Design page: Visual Vocabulary 1' },
  { url: `${B}/Design/webp/D_img2.webp`, dest: 'media/visual-vocabulary-2.webp', note: 'Design page: Visual Vocabulary 2' },
  { url: `${B}/Design/webp/print_1.webp`, dest: 'media/print-1.webp', note: 'Design page: Print Design 1' },
  { url: `${B}/Design/webp/print_2.webp`, dest: 'media/print-2.webp', note: 'Design page: Print Design 2' },
  // Mailers (the official page names the third file "Group.webp")
  { url: `${B}/Mailer/webp/1.webp`, dest: 'media/mailer-1.webp', note: 'Mailer 1' },
  { url: `${B}/Mailer/webp/2.webp`, dest: 'media/mailer-2.webp', note: 'Mailer 2' },
  { url: `${B}/Mailer/webp/Group.webp`, dest: 'media/mailer-3.webp', note: 'Mailer 3 (official file: Group.webp)' },
  { url: `${B}/Mailer/webp/4.webp`, dest: 'media/mailer-4.webp', note: 'Mailer 4' },
  { url: `${B}/Mailer/webp/5.webp`, dest: 'media/mailer-5.webp', note: 'Mailer 5' },
  { url: `${B}/Mailer/webp/6.webp`, dest: 'media/mailer-6.webp', note: 'Mailer 6' },
  { url: `${B}/Mailer/webp/7.webp`, dest: 'media/mailer-7.webp', note: 'Mailer 7' },
  // About page, behind the scenes
  { url: `${B}/BTSimages/web/DSC02056.JPG.jpeg`, dest: 'media/bts-1.jpg', note: 'About page: behind the scenes 1' },
  { url: `${B}/BTSimages/web/dsc00729.jpg`, dest: 'media/bts-2.jpg', note: 'About page: behind the scenes 2' },
  { url: `${B}/BTSimages/web/lizpaul-dsc06414.jpg`, dest: 'media/bts-3.jpg', note: 'About page: behind the scenes (Liz Paul)' },
];
