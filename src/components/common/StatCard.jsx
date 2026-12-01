// ─── StatCard ─────────────────────────────────────────────────────────────────
// Dashboard ke upar wale summary cards.
import { memo } from 'react';

function StatCard({ title, value, subtitle, icon: Icon, accent = 'accent-blue' }) {
  return (
    <div className="card card-hover p-5 flex items-start gap-4">
      <div className={`${accent} rounded-xl p-2.5 shrink-0 shadow-sm`}>
        <Icon size={20} className="text-white" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-surface-500 dark:text-surface-400 truncate">
          {title}
        </p>
        <p className="mt-1 text-2xl font-bold font-data text-surface-900 dark:text-white truncate">{value}</p>
        {subtitle && <p className="mt-1 text-xs text-surface-400 dark:text-surface-500 truncate">{subtitle}</p>}
      </div>
    </div>
  );
}

export default memo(StatCard);