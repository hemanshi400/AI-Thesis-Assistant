function SectionSidebar({ sections, selected, onSelect }) {
  return (
    <nav className="space-y-2">
      {sections.map((section) => (
        <button
          key={section.key}
          type="button"
          onClick={() => onSelect(section.key)}
          className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${selected === section.key ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'}`}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}

export default SectionSidebar;
