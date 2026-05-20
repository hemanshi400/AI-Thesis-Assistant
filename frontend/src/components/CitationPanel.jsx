function CitationPanel({ citations }) {
  if (!citations || citations.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Citations</p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">Source suggestions</h3>
        </div>
      </div>
      <ul className="mt-4 space-y-4 text-sm text-slate-700">
        {citations.map((citation, index) => (
          <li key={index} className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-semibold text-slate-900">{citation.title}</p>
            <p className="mt-1 text-slate-500">{citation.authors} • {citation.year} • {citation.source}</p>
            {citation.doi && (
              <p className="mt-2 text-xs text-slate-500">DOI: <a className="text-slate-700 underline" href={`https://doi.org/${citation.doi}`} target="_blank" rel="noreferrer">{citation.doi}</a></p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CitationPanel;
