import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface Activity {
  id: number;
  title: string;
  time: string;
  status: 'completed' | 'pending' | 'alert';
  description: string;
}

const activities: Activity[] = [
  {
    id: 1,
    title: 'Irrigação Setor A',
    time: '08:00',
    status: 'completed',
    description: 'Irrigação concluída - 2.5h'
  },
  {
    id: 2,
    title: 'Colheita de Milho',
    time: '09:30',
    status: 'pending',
    description: 'Área 3 - 15 hectares'
  },
  {
    id: 3,
    title: 'Aplicação de Defensivos',
    time: '14:00',
    status: 'pending',
    description: 'Cultura de soja - Setor B'
  },
  {
    id: 4,
    title: 'Verificação de Gado',
    time: '16:00',
    status: 'alert',
    description: 'Pasto 2 - Atenção necessária'
  },
];

export function ActivitySection() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-gray-900 mb-4">Atividades do Dia</h3>
      <div className="space-y-3">
        {activities.map((activity) => (
          <div 
            key={activity.id} 
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex-shrink-0 mt-1">
              {activity.status === 'completed' && (
                <CheckCircle className="h-5 w-5 text-green-600" />
              )}
              {activity.status === 'pending' && (
                <Clock className="h-5 w-5 text-amber-500" />
              )}
              {activity.status === 'alert' && (
                <AlertCircle className="h-5 w-5 text-red-500" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm text-gray-900">{activity.title}</p>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
              <p className="text-xs text-gray-600">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
