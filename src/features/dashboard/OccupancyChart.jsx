// ─── OccupancyChart (pie / donut) ─────────────────────────────────────────────
// Occupied vs Vacant, beech mein occupancy %.
import { memo, useMemo } from 'react';
import { ResponsivePie } from '@nivo/pie';
import ChartCard from '../../components/common/ChartCard';
import { getNivoTheme, CHART_COLORS } from '../../utils/nivoTheme';

const LEGEND = [
  { label: 'Occupied', color: CHART_COLORS.green },
  { label: 'Vacant', color: CHART_COLORS.amber },
];

function OccupancyChart({ occupied, vacant, dark, className }) {
  const theme = useMemo(() => getNivoTheme(dark), [dark]);

  const data = useMemo(
    () => [
      { id: 'Occupied', label: 'Occupied', value: occupied },
      { id: 'Vacant', label: 'Vacant', value: vacant },
    ],
    [occupied, vacant]
  );

  const total = occupied + vacant;
  const rate = total ? Math.round((occupied / total) * 100) : 0;

  return (
    <ChartCard title="Occupancy Rate" subtitle="Occupied vs vacant properties" legend={LEGEND} className={className}>
      <div className="relative h-64 sm:h-72">
        <ResponsivePie
          data={data}
          theme={theme}
          margin={{ top: 16, right: 16, bottom: 16, left: 16 }}
          innerRadius={0.68}
          padAngle={2}
          cornerRadius={4}
          activeOuterRadiusOffset={6}
          colors={[CHART_COLORS.green, CHART_COLORS.amber]}
          borderWidth={0}
          enableArcLinkLabels={false}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor="#ffffff"
        />

        {/* Donut ke beech mein % (click chart ko na rokay, is liye pointer-events-none) */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-data text-3xl font-bold text-surface-900 dark:text-white">{rate}%</span>
          <span className="text-xs text-surface-400">occupied</span>
        </div>
      </div>
    </ChartCard>
  );
}

export default memo(OccupancyChart);