// ─── Nivo theme ───────────────────────────────────────────────────────────────
// Charts ke text, axis aur tooltip ke colors light/dark mode ke hisaab se.
// Dashboard aur Reports page dono isi ko use karenge.

// Charts ke colors (legend aur bars/lines mein same use hote hain)
export const CHART_COLORS = {
  brand: '#3366f5',
  green: '#10b981',
  amber: '#f59e0b',
  red: '#ef4444',
  muted: '#94a3b8',
};

export const getNivoTheme = (dark) => {
  const text = dark ? '#94a3b8' : '#64748b';
  const axisLine = dark ? '#475569' : '#e2e8f0';
  const gridLine = dark ? '#334155' : '#f1f5f9'; // dark mein card (#1e293b) se alag nazar aaye

  return {
    background: 'transparent',
    text: { fontSize: 11, fill: text },
    axis: {
      domain: { line: { stroke: axisLine } },
      ticks: { line: { stroke: axisLine }, text: { fill: text } },
      legend: { text: { fill: text } },
    },
    grid: { line: { stroke: gridLine } },
    crosshair: { line: { stroke: text } },
    tooltip: {
      container: {
        background: dark ? '#0f172a' : '#ffffff',
        color: dark ? '#e2e8f0' : '#1e293b',
        fontSize: 12,
        borderRadius: '8px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.18)',
      },
    },
  };
};