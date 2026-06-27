import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = [
  '#1A4D2E', '#C8956C', '#2d7a4f', '#e6c36a', '#0D3B21',
  '#b8960c', '#3a9463', '#f0d98a', '#145c35', '#d4a843',
  '#4aab74', '#ffd966', '#1e6b3d',
];

const formatAED = (v) =>
  `AED ${Number(v).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="rounded-xl shadow-xl px-4 py-3 text-sm" style={{ background: '#1A4D2E', border: '1px solid #C8956C', color: 'white' }}>
        <p className="font-bold mb-1" style={{ color: '#C8956C' }}>{d.name}</p>
        <p className="text-xs">{d.percentage}% &nbsp;|&nbsp; {formatAED(d.amount)}</p>
      </div>
    );
  }
  return null;
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }) => {
  if (parseFloat(percentage) < 5) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight="bold">
      {percentage}%
    </text>
  );
};

export default function InheritancePieChart({ distribution }) {
  const data = distribution.map((d, i) => ({
    name: d.heir,
    value: parseFloat(d.percentage),
    percentage: d.percentage,
    amount: d.amount,
    fill: COLORS[i % COLORS.length],
  }));

  return (
    <div className="w-full" style={{ height: 360 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="48%"
            outerRadius={130}
            innerRadius={55}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            strokeWidth={2}
            stroke="#fff"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ color: '#374151', fontSize: 12, fontWeight: 500 }}>{value}</span>
            )}
            wrapperStyle={{ paddingTop: 16 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}