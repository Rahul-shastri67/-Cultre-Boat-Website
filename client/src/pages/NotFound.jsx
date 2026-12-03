import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { Wave, BrandIcon } from '../components/Nautical';

export default function NotFound() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-midnight px-6 text-center text-white">
      <Seo title="Page not found" path="/404" noindex />
      <div className="relative z-10">
        <BrandIcon name="anchor" size={56} animate className="mx-auto" />
        <h1 className="t-display mt-6">404</h1>
        <p className="lede mx-auto mt-4 text-white/75">This page drifted off course.</p>
        <Link to="/" className="btn btn-coral mt-8">Back to the harbour</Link>
      </div>
      <Wave className="absolute bottom-0 left-0 text-white/15" />
    </section>
  );
}
