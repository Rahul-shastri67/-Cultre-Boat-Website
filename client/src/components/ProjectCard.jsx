import { memo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Img from './Img';
import ImageReveal from './ImageReveal';

/** Size the card from the outside (aspect-* / h-full). The image fills it, so grid rows stay even. */
function ProjectCard({ project, className = 'aspect-[4/5]', eager = false, delay = 0, sizes = '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw' }) {
  return (
    <Link to={`/work/${project.slug}`}
      className={`group relative block h-full w-full overflow-hidden rounded-card bg-navy ${className}`}>
      <ImageReveal className="absolute inset-0" delay={delay} immediate={eager}>
        <Img src={project.cover} alt="" eager={eager} sizes={sizes}
          className="h-full w-full transition-transform duration-[1100ms] ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]" />
      </ImageReveal>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/10 to-transparent opacity-100 transition-opacity duration-500 md:opacity-70 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white transition-transform duration-500 md:translate-y-2 md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold leading-tight">{project.title}</h3>
          <p className="mt-1 truncate text-sm text-white/80">{project.client && project.client !== project.title ? project.client : project.categories.join(', ')}</p>
        </div>
        <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-coral text-midnight transition-transform duration-500 group-hover:rotate-45 group-focus-visible:rotate-45">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}
export default memo(ProjectCard);
