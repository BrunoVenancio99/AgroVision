import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', producao: 4200, meta: 4000 },
  { month: 'Fev', producao: 4500, meta: 4200 },
  { month: 'Mar', producao: 4800, meta: 4500 },
  { month: 'Abr', producao: 5100, meta: 4800 },
  { month: 'Mai', producao: 5300, meta: 5000 },
  { month: 'Jun', producao: 5800, meta: 5200 },
];

export function ProductionChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-gray-900 mb-4">Produção Agrícola - Últimos 6 Meses</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="producao" 
            stroke="#16a34a" 
            strokeWidth={2}
            name="Produção (kg)"
            dot={{ fill: '#16a34a', r: 4 }}
          />
          <Line 
            type="monotone" 
            dataKey="meta" 
            stroke="#78716c" 
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Meta (kg)"
            dot={{ fill: '#78716c', r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
