import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { KPICard } from './components/KPICard';
import { ProductionChart } from './components/ProductionChart';
import { LivestockChart } from './components/LivestockChart';
import { ActivitySection } from './components/ActivitySection';
import { CropReportSection } from './components/CropReportSection';
import { ClimateSection } from './components/ClimateSection';
import { Package, Activity, MapPin, ShoppingCart } from 'lucide-react';

export default function App() {
  const [activeMenuItem, setActiveMenuItem] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar activeItem={activeMenuItem} onItemClick={setActiveMenuItem} />
      <Header />
      
      <main className="ml-64 mt-16 p-6">
        <div className="max-w-[1600px] mx-auto">
          {/* Page Title */}
          <div className="mb-6">
            <h1 className="text-gray-900">Dashboard - Visão Geral</h1>
            <p className="text-sm text-gray-600 mt-1">
              Acompanhe em tempo real todas as métricas da sua produção agropecuária
            </p>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <KPICard
              title="Produção do Dia"
              value="1,247 kg"
              change="+12% vs ontem"
              changeType="positive"
              icon={Package}
              iconColor="bg-gradient-to-br from-green-500 to-green-600"
            />
            <KPICard
              title="Operações Ativas"
              value="18"
              change="3 em andamento"
              changeType="neutral"
              icon={Activity}
              iconColor="bg-gradient-to-br from-amber-500 to-amber-600"
            />
            <KPICard
              title="Total de Propriedades"
              value="5"
              change="645 hectares"
              changeType="neutral"
              icon={MapPin}
              iconColor="bg-gradient-to-br from-emerald-500 to-emerald-600"
            />
            <KPICard
              title="Novos Pedidos"
              value="24"
              change="+8% esta semana"
              changeType="positive"
              icon={ShoppingCart}
              iconColor="bg-gradient-to-br from-teal-500 to-teal-600"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ProductionChart />
            <LivestockChart />
          </div>

       
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ActivitySection />
            <CropReportSection />
            <ClimateSection />
          </div>
        </div>
      </main>
    </div>
  );
}
