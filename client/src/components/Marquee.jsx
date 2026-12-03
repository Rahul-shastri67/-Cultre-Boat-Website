export default function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden" aria-label="Brands we have worked with">
      <ul className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-2xl font-bold text-white/85 md:text-4xl">
        {row.map((n, i) => (
          <li key={`${n}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-12">
            {n}<span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coral" />
          </li>
        ))}
      </ul>
    </div>
  );
}
