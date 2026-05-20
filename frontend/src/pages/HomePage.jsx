import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const FORMATS = ['IEEE', 'APA', 'MLA'];

function HomePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [keywords, setKeywords] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [formatType, setFormatType] = useState('IEEE');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!title.trim() || !abstract.trim()) {
      setError('Please provide both a title and an abstract.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/generate/full', {
        title: title.trim(),
        abstract: abstract.trim(),
        keywords: keywords.trim(),
        conclusion: conclusion.trim(),
        formatType
      });

      navigate('/editor', {
        state: {
          title: title.trim(),
          abstract: abstract.trim(),
          keywords: keywords.trim(),
          conclusion: conclusion.trim(),
          formatType,
          draft: response.data
        }
      });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to generate draft. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Research assistant</p>
        <h2 className="mt-3 text-4xl font-semibold text-slate-900">Generate structured academic drafts with AI support</h2>
        <p className="mt-4 max-w-3xl text-slate-600">Use the form below to start a thesis or report draft. The tool suggests citation context from real academic sources, but always verify and edit before finalizing.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Structured draft</p>
            <p className="mt-2">Generates introduction, literature review, methodology, results placeholder, discussion, and conclusion.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Citation-aware</p>
            <p className="mt-2">Connects to Crossref for citation suggestions and avoids inventing fake references.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Save & export</p>
            <p className="mt-2">Login to save drafts, access your work later, and export to PDF.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="title">Title *</label>
          <input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="Enter your research title"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="abstract">Abstract *</label>
          <textarea
            id="abstract"
            value={abstract}
            onChange={(e) => setAbstract(e.target.value)}
            rows="5"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="Provide a concise abstract for the research"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="keywords">Keywords</label>
          <input
            id="keywords"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="Separate keywords with commas"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="conclusion">Conclusion (optional)</label>
          <textarea
            id="conclusion"
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            rows="3"
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            placeholder="Optional starting point for the conclusion"
          />
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="format">Formatting Style</label>
            <select
              id="format"
              value={formatType}
              onChange={(e) => setFormatType(e.target.value)}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            >
              {FORMATS.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Generating...' : 'Generate Draft'}
            </button>
          </div>
        </div>

        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold">Pro tip</p>
          <p className="mt-2">Login to save your draft and access it later from the Saved Drafts page.</p>
        </div>
      </form>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <h3 className="text-lg font-semibold text-slate-900">How it works</h3>
        <ul className="mt-4 space-y-3 text-sm text-slate-600">
          <li>1. Enter your title and abstract.</li>
          <li>2. Generate a structured draft with academic sections.</li>
          <li>3. Review, edit, and export as PDF.</li>
        </ul>
      </div>
    </section>
  );
}

export default HomePage;
