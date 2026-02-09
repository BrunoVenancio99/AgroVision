import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { category: 'Bovinos', quantidade: 245, producao: 3200 },
  { category: 'Suínos', quantidade: 180, producao: 2100 },
  { category: 'Aves', quantidade: 1500, producao: 4800 },
  { category: 'Caprinos', quantidade: 95, producao: 850 },
];

export function LivestockChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-gray-900 mb-4">Desempenho Pecuário</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="category" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
          <Legend />
          <Bar dataKey="quantidade" fill="#16a34a" name="Quantidade" radius={[8, 8, 0, 0]} />
          <Bar dataKey="producao" fill="#78716c" name="Produção (kg)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
