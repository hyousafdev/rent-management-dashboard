// ─── ProfitTrendChart (line) ──────────────────────────────────────────────────
// Mahine ke hisaab se: Revenue, Expenses aur Profit.
import { memo, useMemo } from 'react';
import { ResponsiveLine } from '@nivo/line';
import ChartCard from '../../components/common/ChartCard';
import { getNivoTheme, CHART_COLORS } from '../../utils/nivoTheme';
import { formatRs } from '../../utils/format';

const LEGEND = [
  { label: 'Revenue', color: CHART_COLORS.brand },
  { label: 'Expenses', color: CHART_COLORS.red },
  { label: 'Profit', color: CHART_COLORS.green },
];

// Axis par 500000 ki jagah "500k"
const formatAxis = (value) => (value === 0 ? '0' : `${value / 1000}k`);

function ProfitTrendChart({ months, dark, className }) {
  const theme = useMemo(() => getNivoTheme(dark), [dark]);

  // Nivo line format: [{ id, data: [{ x, y }] }]
  const data = useMemo(
    () => [
      { id: 'Revenue', data: months.map((m) => ({ x: m.shortLabel, y: m.income })) },
      { id: 'Expenses', data: months.map((m) => ({ x: m.shortLabel, y: m.expenses })) },
      { id: 'Profit', data: months.map((m) => ({ x: m.shortLabel, y: m.profit })) },
    ],
    [months]
  );

  // Y axis hamesha 0 se shuru (profit negative ho to us se neeche tak)
  const minValue = useMemo(() => Math.min(0, ...months.map((m) => m.profit)), [months]);

  return (
    <ChartCard
      title="Revenue Trend"
      subtitle="Monthly revenue, expenses and profit"
      legend={LEGEND}
      className={className}
    >
      <div className="h-64 sm:h-80">
        <ResponsiveLine
          data={data}
          theme={theme}
          margin={{ top: 10, right: 16, bottom: 32, left: 48 }}
          xScale={{ type: 'point' }}
          yScale={{ type: 'linear', min: minValue, max: 'auto' }}
          yFormat={(value) => formatRs(value)}
          curve="monotoneX"
          colors={[CHART_COLORS.brand, CHART_COLORS.red, CHART_COLORS.green]}
          lineWidth={2.5}
          axisTop={null}
          axisRight={null}
          axisBottom={{ tickSize: 0, tickPadding: 10 }}
          axisLeft={{ tickSize: 0, tickPadding: 8, format: formatAxis }}
          enableGridX={false}
          pointSize={7}
          pointColor={dark ? '#1e293b' : '#ffffff'}
          pointBorderWidth={2}
          pointBorderColor={{ from: 'seriesColor' }}
          useMesh
        />
      </div>
    </ChartCard>
  );
}

export default memo(ProfitTrendChart);