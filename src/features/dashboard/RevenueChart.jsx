// ─── RevenueChart (line) ──────────────────────────────────────────────────────
// Mahine ke hisaab se: Expected rent vs Collected rent.
import { memo, useMemo } from 'react';
import { ResponsiveLine } from '@nivo/line';
import ChartCard from '../../components/common/ChartCard';
import { getNivoTheme, CHART_COLORS } from '../../utils/nivoTheme';
import { formatRs } from '../../utils/format';

const LEGEND = [
  { label: 'Expected', color: CHART_COLORS.muted },
  { label: 'Collected', color: CHART_COLORS.brand },
];

// Axis par 640000 ki jagah "640k"
const formatAxis = (value) => (value === 0 ? '0' : `${value / 1000}k`);

function RevenueChart({ months, dark, className }) {
  const theme = useMemo(() => getNivoTheme(dark), [dark]);

  // Nivo line format: [{ id, data: [{ x, y }] }]
  const data = useMemo(
    () => [
      { id: 'Expected', data: months.map((m) => ({ x: m.shortLabel, y: m.expected })) },
      { id: 'Collected', data: months.map((m) => ({ x: m.shortLabel, y: m.collected })) },
    ],
    [months]
  );

  return (
    <ChartCard
      title="Monthly Revenue"
      subtitle="Rent expected vs rent collected"
      legend={LEGEND}
      className={className}
    >
      <div className="h-64 sm:h-72">
        <ResponsiveLine
          data={data}
          theme={theme}
          margin={{ top: 10, right: 16, bottom: 32, left: 48 }}
          xScale={{ type: 'point' }}
          yScale={{ type: 'linear', min: 0, max: 'auto' }}
          yFormat={(value) => formatRs(value)}
          curve="monotoneX"
          colors={[CHART_COLORS.muted, CHART_COLORS.brand]}
          lineWidth={2.5}
          axisTop={null}
          axisRight={null}
          axisBottom={{ tickSize: 0, tickPadding: 10 }}
          axisLeft={{ tickSize: 0, tickPadding: 8, format: formatAxis }}
          enableGridX={false}
          enableArea
          areaOpacity={0.08}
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

export default memo(RevenueChart);