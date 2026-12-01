// ─── PageSkeleton ─────────────────────────────────────────────────────────────
// Lazy page load hote waqt dikhta hai.
export default function PageSkeleton() {
  return (
    <div className="page-wrapper space-y-4" aria-busy="true" aria-label="Loading page">
      <div className="skeleton h-8 w-48" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-28 rounded-2xl" />
        ))}
      </div>
      <div className="skeleton h-64 rounded-2xl" />
    </div>
  );
}