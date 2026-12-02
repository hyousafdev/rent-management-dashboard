// ─── TopTenants ───────────────────────────────────────────────────────────────
// Sab se zyada rent dene wale tenants. Bar HTML/CSS se bani hai (mobile par naam kabhi nahi kat'te).
import { memo } from 'react';
import ChartCard from '../../components/common/ChartCard';
import { formatRs } from '../../utils/format';

function TopTenants({ tenants, className }) {
  // Sab se bade amount ko 100% maan kar baqi ki bar ki width nikalte hain
  const maxCollected = tenants[0]?.collected || 1;

  return (
    <ChartCard title="Top Tenants" subtitle="By rent paid so far" className={className}>
      {tenants.length === 0 ? (
        <p className="py-10 text-center text-sm text-surface-400">No payment data yet</p>
      ) : (
        <ol className="space-y-4">
          {tenants.map((tenant, index) => (
            <li key={tenant.id}>
              <div className="mb-1.5 flex items-center gap-3">
                {/* Rank */}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-surface-800 dark:text-surface-100">{tenant.name}</p>
                  <p className="text-xs text-surface-400">
                    {tenant.paidCount} of {tenant.totalCount} months paid
                  </p>
                </div>

                <span className="font-data whitespace-nowrap text-sm font-semibold">{formatRs(tenant.collected)}</span>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-700">
                <div
                  className="h-full rounded-full bg-brand-500 transition-all duration-500"
                  style={{ width: `${(tenant.collected / maxCollected) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </ChartCard>
  );
}

export default memo(TopTenants);