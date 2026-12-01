// ─── PageHeader ───────────────────────────────────────────────────────────────
// Page ka title + subtitle + action button (jaise "Add Tenant").
// Scroll karne par upar chipka rehta hai (sticky), taake button hamesha nazar aaye.
// Sticky "main" ke scroll area ke hisaab se kaam karta hai (AppLayout mein overflow-y-auto).
import { memo } from 'react';

function PageHeader({ title, subtitle, action }) {
  return (
    <div
      className="sticky top-0 z-10 -mx-4 mb-6 flex items-center justify-between gap-3 bg-surface-50/90 px-4 py-3
        backdrop-blur md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 dark:bg-surface-950/90"
    >
      {/* Title: lamba ho to truncate (min-w-0 ke bina truncate kaam nahi karta) */}
      <div className="min-w-0">
        <h2 className="truncate text-xl font-bold tracking-tight text-surface-900 sm:text-2xl dark:text-white">
          {title}
        </h2>
        {subtitle && <p className="truncate text-sm text-surface-500 dark:text-surface-400">{subtitle}</p>}
      </div>

      {/* Action button: kabhi shrink nahi hota */}
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export default memo(PageHeader);