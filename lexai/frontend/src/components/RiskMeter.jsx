import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts';

function riskColor(score) {
  if (score <= 30) return '#10b981';
  if (score <= 60) return '#f59e0b';
  return '#ef4444';
}

export default function RiskMeter({ score = 0, explanation = '' }) {
  const color = riskColor(score);
  const data = [{ name: 'Risk', value: score, fill: color }];

  return (
    <div className="glass p-4 space-y-3">
      <h3 className="text-lg font-semibold">Risk Score</h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart cx="50%" cy="50%" innerRadius="45%" outerRadius="90%" barSize={16} data={data} startAngle={180} endAngle={0}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar dataKey="value" cornerRadius={10} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-3xl font-bold" style={{ color }}>{Math.round(score)}%</p>
      <p className="text-sm text-slate-300">{explanation || 'Risk assessment appears after analysis.'}</p>
    </div>
  );
}
