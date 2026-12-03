import { Helmet } from 'react-helmet-async';
import { SITE } from '../data/site';

export default function Seo({ title, description, path = '/', image, jsonLd, noindex }) {
  const full = title ? `${title} | ${SITE.name}` : `${SITE.name} | Creative Studio for Brand Strategy & Digital Creation`;
  const url = `${SITE.url}${path}`;
  const desc = description || 'Cultre Boat is an independent creative studio in New Delhi: brand strategy, thoughtful design and digital storytelling for brands ready to make a mark.';
  const img = image ? (image.startsWith('http') ? image : `${SITE.url}${image}`) : undefined;
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      {img && <meta property="og:image" content={img} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={desc} />
      {img && <meta name="twitter:image" content={img} />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
