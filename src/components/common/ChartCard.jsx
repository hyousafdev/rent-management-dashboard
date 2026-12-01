// ─── ChartCard ────────────────────────────────────────────────────────────────
// Chart ke upar title, subtitle aur HTML legend. Legend HTML mein hai (Nivo ki nahi),
// is liye dark mode aur mobile par hamesha theek dikhti hai.
// legend: [{ label, color }]
import { memo } from 'react';

function ChartCard({ title, subtitle, legend, children, className = '' }) {
  return (
    <div className={`card p-5 ${className}`}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-surface-800 dark:text-surface-100">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-surface-400 dark:text-surface-500">{subtitle}</p>}
        </div>

        {legend && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-surface-500 dark:text-surface-400">
            {legend.map(({ label, color }) => (
              <li key={label} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                {label}
              </li>
            ))}
          </ul>
        )}
      </div>

      {children}
    </div>
  );
}

export default memo(ChartCard);