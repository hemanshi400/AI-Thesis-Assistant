import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import useAuth from '../hooks/useAuth';

function SavedProjectsPage() {
  const { token, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/auth');
      return;
    }

    const fetchProjects = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await api.get('/projects');
        setProjects(response.data);
      } catch (err) {
        console.error(err);
        setError('Unable to load saved drafts.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [token, navigate]);

  const handleOpen = (project) => {
    navigate('/editor', { state: { ...project, draft: { sections: project.sections, disclaimer: project.disclaimer, warnings: project.warnings } } });
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Saved drafts</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">Your saved projects</h2>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex h-12 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:border-slate-400"
          >
            Logout
          </button>
        </div>
      </div>

      {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600">Loading saved drafts...</div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-slate-700">No saved drafts yet. Generate a draft and save it from the editor.</div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <div key={project._id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{project.title}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
                    <span>Version {project.version || 1}</span>
                    <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                    <span>{project.formatType || 'IEEE'}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpen(project)}
                  className="inline-flex h-11 items-center justify-center rounded-2xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Open draft
                </button>
              </div>
              <p className="mt-4 text-sm text-slate-600">{project.abstract.slice(0, 160)}{project.abstract.length > 160 ? '...' : ''}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedProjectsPage;
