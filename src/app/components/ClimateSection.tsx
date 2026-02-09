import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react';

export function ClimateSection() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
      <h3 className="text-gray-900 mb-4">Clima e Irrigação</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Thermometer className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-gray-600">Temperatura</p>
            <p className="text-sm text-gray-900">26°C</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-100 rounded-lg">
            <Droplets className="h-5 w-5 text-cyan-600" />
          </div>
          <div>
            <p className="text-xs text-gray-600">Umidade</p>
            <p className="text-sm text-gray-900">68%</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="p-2 bg-slate-100 rounded-lg">
            <Wind className="h-5 w-5 text-slate-600" />
          </div>
          <div>
            <p className="text-xs text-gray-600">Vento</p>
            <p className="text-sm text-gray-900">12 km/h</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-100 rounded-lg">
            <Cloud className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <p className="text-xs text-gray-600">Previsão</p>
            <p className="text-sm text-gray-900">Parcial</p>
          </div>
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-900">Sistema de Irrigação</span>
          <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">Ativo</span>
        </div>
        <p className="text-xs text-gray-600">Próxima irrigação: Amanhã às 06:00</p>
      </div>
    </div>
  );
}
