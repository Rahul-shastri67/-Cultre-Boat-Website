export default function FilterBar({ options, value, onChange, label = 'Filter' }) {
  return (
    <div role="group" aria-label={label} className="glass-light -mx-1 flex gap-2 overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
      {options.map((o) => {
        const active = o === value;
        return (
          <button key={o} type="button" aria-pressed={active} onClick={() => onChange(o)}
            className={`min-h-[44px] shrink-0 rounded-full px-5 font-display text-sm font-semibold transition-colors ${active ? 'bg-coral text-midnight' : 'text-navy hover:bg-white'}`}>
            {o}
          </button>
        );
      })}
    </div>
  );
}
