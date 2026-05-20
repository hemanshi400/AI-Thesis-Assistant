function LoadingSpinner() {
  return (
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-slate-300 border-t-slate-900" style={{ animation: 'spin 0.8s linear infinite' }}>
      <span className="sr-only">Loading</span>
    </div>
  );
}

export default LoadingSpinner;
