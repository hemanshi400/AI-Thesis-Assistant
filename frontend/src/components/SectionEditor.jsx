function SectionEditor({ title, content, onChange }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600">Edit the selected section and preserve the academic tone.</p>
        </div>
      </div>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        rows="12"
        className="mt-5 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-4 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
      />
    </div>
  );
}

export default SectionEditor;
