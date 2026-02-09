import { TrendingUp, TrendingDown } from 'lucide-react';

interface CropData {
  crop: string;
  area: string;
  progress: number;
  status: 'good' | 'warning';
}

const crops: CropData[] = [
  { crop: 'Soja', area: '250 ha', progress: 85, status: 'good' },
  { crop: 'Milho', area: '180 ha', progress: 65, status: 'good' },
  { crop: 'Trigo', area: '120 ha', progress: 45, status: 'warning' },
  { crop: 'Feijão', area: '95 ha', progress: 90, status: 'good' },
];

export function CropReportSection() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-gray-900 mb-4">Relatório de Safra</h3>
      <div className="space-y-4">
        {crops.map((crop) => (
          <div key={crop.crop}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-900">{crop.crop}</span>
                <span className="text-xs text-gray-500">({crop.area})</span>
              </div>
              <div className="flex items-center gap-1">
                {crop.status === 'good' ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-amber-500" />
                )}
                <span className="text-sm text-gray-900">{crop.progress}%</span>
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  crop.status === 'good' ? 'bg-green-600' : 'bg-amber-500'
                }`}
                style={{ width: `${crop.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
