import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import api from '../services/api';
import formatService from '../services/formatService';
import SectionSidebar from '../components/SectionSidebar';
import SectionEditor from '../components/SectionEditor';
import CitationPanel from '../components/CitationPanel';
import LoadingSpinner from '../components/LoadingSpinner';
import useAuth from '../hooks/useAuth';

const SECTION_ORDER = [
  { key: 'introduction', label: 'Introduction' },
  { key: 'literatureReview', label: 'Literature Review' },
  { key: 'problemStatement', label: 'Problem Statement' },
  { key: 'methodology', label: 'Methodology' },
  { key: 'results', label: 'Results' },
  { key: 'discussion', label: 'Discussion' },
  { key: 'conclusion', label: 'Conclusion' }
];

function EditorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const draftState = location.state?.draft;
  const metadata = location.state || {};
  const [sections, setSections] = useState(draftState?.sections || {});
  const [selectedSection, setSelectedSection] = useState('introduction');
  const [loading, setLoading] = useState(false);
  const [warnings, setWarnings] = useState(draftState?.warnings || []);
  const [citations, setCitations] = useState(draftState?.citationSources || []);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!draftState) {
      navigate('/');
    }
  }, [draftState, navigate]);

  const activeSection = useMemo(() => sections[selectedSection] || '', [sections, selectedSection]);

  const handleUpdate = (key, value) => {
    setSections((current) => ({ ...current, [key]: value }));
  };

  const handleRegenerate = async (sectionKey) => {
    if (!metadata.title || !metadata.abstract) {
      setError('Missing original input context. Please go back and generate again.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/generate/section', {
        title: metadata.title,
        abstract: metadata.abstract,
        keywords: metadata.keywords,
        conclusion: metadata.conclusion,
        sectionKey
      });

      setSections((current) => ({ ...current, [sectionKey]: response.data.content || current[sectionKey] }));
      setWarnings((prev) => prev);
      if (response.data.citationSources) {
        setCitations(response.data.citationSources);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to regenerate this section.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = async () => {
    setLoading(true);
    setError('');

    try {
      const element = document.getElementById('export-content');
      const canvas = await html2canvas(element, { backgroundColor: '#ffffff', scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = (canvas.height * pageWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight);
      pdf.save('ai-thesis-draft.pdf');
    } catch (err) {
      console.error(err);
      setError('Unable to export PDF. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    if (!isAuthenticated) {
      setError('Please login to save your draft.');
      setFeedback('');
      return;
    }

    setLoading(true);
    setError('');
    setFeedback('');

    try {
      const response = await api.post('/projects', {
        title: metadata.title,
        abstract: metadata.abstract,
        keywords: metadata.keywords,
        conclusion: metadata.conclusion,
        formatType: metadata.formatType,
        sections,
        disclaimer: draftState?.disclaimer,
        warnings
      });
      setFeedback(`Draft saved successfully as version ${response.data.version}.`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Unable to save draft.');
    } finally {
      setLoading(false);
    }
  };

  const formattedDocument = useMemo(() => formatService.formatDocument(sections, metadata.formatType), [sections, metadata.formatType]);

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Editor</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Review & refactor</h2>
            <p className="mt-2 text-sm text-slate-600">Edit each section, regenerate if needed, and export a polished draft.</p>
          </div>

          <SectionSidebar
            sections={SECTION_ORDER}
            selected={selectedSection}
            onSelect={setSelectedSection}
          />

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p className="font-semibold">Disclaimer</p>
            <p className="mt-2">This output is AI-assisted and should be reviewed carefully by a human author.</p>
          </div>
        </div>
      </aside>

      <section className="space-y-6">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-500">Draft summary</p>
              <h3 className="mt-1 text-xl font-semibold text-slate-900">{metadata.title || 'Untitled research'}</h3>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => handleRegenerate(selectedSection)}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Regenerate section
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-700 px-5 text-sm font-semibold text-white transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={handleExportPDF}
                disabled={loading}
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Export to PDF
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-semibold">Formatting</p>
              <p>{metadata.formatType || 'IEEE'}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-semibold">Keywords</p>
              <p>{metadata.keywords || 'None provided'}</p>
            </div>
          </div>
        </div>

        {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
        {feedback && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{feedback}</div>}

        {warnings?.length > 0 && (
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 shadow-soft">
            <p className="font-semibold">Plagiarism awareness</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <CitationPanel citations={citations} />

        <div id="export-content" className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
          {SECTION_ORDER.map((section) => (
            <div key={section.key} className="space-y-3">
              <h4 className="text-lg font-semibold text-slate-900">{section.label}</h4>
              <p className="text-sm text-slate-600">{section.key === selectedSection ? 'Highlighted below for editing.' : 'Review this section for clarity and academic tone.'}</p>
              <p className="whitespace-pre-line text-sm leading-7 text-slate-700">{sections[section.key] || 'No generated content available yet.'}</p>
            </div>
          ))}
        </div>

        <SectionEditor
          title={SECTION_ORDER.find((item) => item.key === selectedSection)?.label || ''}
          content={activeSection}
          onChange={(value) => handleUpdate(selectedSection, value)}
        />

        {loading && (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">
            <LoadingSpinner />
            <p className="mt-3 text-sm">Processing your request. This can take a few moments.</p>
          </div>
        )}
        {!isAuthenticated && (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
            <p>
              Want to save your draft?{' '}
              <Link className="font-semibold text-slate-900 underline" to="/auth">
                Login or register
              </Link>
              .
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default EditorPage;
