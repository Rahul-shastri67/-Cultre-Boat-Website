export const Skeletons = ({ n = 6, className = 'aspect-[4/5]' }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading">
    {Array.from({ length: n }).map((_, i) => <div key={i} className={`skeleton rounded-card ${className}`} />)}
  </div>
);

export const ErrorState = ({ error, onRetry }) => (
  <div role="alert" className="rounded-card border border-coral/40 bg-white p-8 text-center">
    <p className="font-display text-lg font-semibold">We couldn’t load this.</p>
    <p className="mt-2 text-muted">{error?.message || 'Something went wrong.'}</p>
    {onRetry && <button onClick={onRetry} className="btn btn-coral mt-5">Try again</button>}
  </div>
);

export const EmptyState = ({ title, children }) => (
  <div className="rounded-card border border-navy/15 bg-white/60 p-10 text-center">
    <p className="font-display text-lg font-semibold">{title}</p>
    {children && <div className="mt-2 text-muted">{children}</div>}
  </div>
);
