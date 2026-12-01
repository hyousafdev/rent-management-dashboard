// ─── PaymentsChart (bar) ──────────────────────────────────────────────────────
// Mahine ke hisaab se: kitni payments Paid (paid + paid late) aur kitni Unpaid.
import { memo, useMemo } from 'react';
import { ResponsiveBar } from '@nivo/bar';
import ChartCard from '../../components/common/ChartCard';
import { getNivoTheme, CHART_COLORS } from '../../utils/nivoTheme';

const LEGEND = [
  { label: 'Paid', color: CHART_COLORS.green },
  { label: 'Unpaid', color: CHART_COLORS.red },
];

// Har bar ka colour uski key (Paid / Unpaid) se
const getBarColor = ({ id }) => (id === 'Paid' ? CHART_COLORS.green : CHART_COLORS.red);

// Y axis par sirf poore number (2.5 payments nahi hoti)
const formatCount = (value) => (Number.isInteger(value) ? value : '');

function PaymentsChart({ months, dark, className }) {
  const theme = useMemo(() => getNivoTheme(dark), [dark]);

  const data = useMemo(
    () => months.map((m) => ({ month: m.shortLabel, Paid: m.paidCount, Unpaid: m.unpaidCount })),
    [months]
  );

  return (
    <ChartCard title="Paid vs Unpaid" subtitle="Number of payments per month" legend={LEGEND} className={className}>
      <div className="h-64 sm:h-72">
        <ResponsiveBar
          data={data}
          theme={theme}
          keys={['Paid', 'Unpaid']}
          indexBy="month"
          groupMode="grouped"
          margin={{ top: 10, right: 16, bottom: 32, left: 40 }}
          padding={0.3}
          innerPadding={4}
          borderRadius={4}
          colors={getBarColor}
          axisTop={null}
          axisRight={null}
          axisBottom={{ tickSize: 0, tickPadding: 8 }}
          axisLeft={{ tickSize: 0, tickPadding: 8, format: formatCount }}
          enableGridY
          labelSkipWidth={12}
          labelSkipHeight={12}
          labelTextColor="#ffffff"
        />
      </div>
    </ChartCard>
  );
}

export default memo(PaymentsChart);