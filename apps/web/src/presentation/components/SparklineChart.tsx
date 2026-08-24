import React, { useId } from 'react';

interface SparklineChartProps {
  data: number[];
  color?: string;
  height?: number;
}

export const SparklineChart: React.FC<SparklineChartProps> = ({
  data,
  color = '#06b6d4',
  height = 36,
}) => {
  const gradientId = useId();

  if (!data || data.length < 2) {
    return <div style={{ height }} className="w-full bg-slate-800/20 rounded animate-pulse" />;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min === 0 ? 1 : max - min;
  const width = 140;

  const points = data
    .map((val, idx) => {
      const x = (idx / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return { x, y };
    });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPolygonStr = `0,${height} ${polylineStr} ${width},${height}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* Area Fill */}
      <polygon
        fill={`url(#${gradientId})`}
        points={areaPolygonStr}
      />

      {/* Stroke Line */}
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={polylineStr}
      />

      {/* End Point Glow Circle */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r="2.5"
          fill={color}
          className="filter drop-shadow-[0_0_4px_currentColor]"
        />
      )}
    </svg>
  );
};
