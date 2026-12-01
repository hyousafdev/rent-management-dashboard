// ─── PagePlaceholder ──────────────────────────────────────────────────────────
// Real page banne tak ka temporary content.
export default function PagePlaceholder({ title, description }) {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h2 className="page-title">{title}</h2>
          <p className="page-subtitle">{description}</p>
        </div>
      </div>
      <div className="card flex h-48 items-center justify-center text-sm text-surface-400 dark:text-surface-500">
        Coming soon
      </div>
    </div>
  );
}