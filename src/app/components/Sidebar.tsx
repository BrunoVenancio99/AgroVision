import { 
  LayoutGrid, 
  TrendingUp, 
  Beef, 
  Wheat, 
  FileText, 
  CheckSquare, 
  User 
} from 'lucide-react';

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: LayoutGrid },
    { id: 'production', label: 'Produção', icon: TrendingUp },
    { id: 'livestock', label: 'Pecuária', icon: Beef },
    { id: 'crops', label: 'Lavouras', icon: Wheat },
    { id: 'reports', label: 'Relatórios', icon: FileText },
    { id: 'activities', label: 'Atividades', icon: CheckSquare },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-green-800 to-green-900 text-white shadow-lg">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <Wheat className="h-8 w-8 text-green-300" />
          <h1 className="text-xl text-white">AgroManage</h1>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-white/20 text-white shadow-md' 
                    : 'text-green-100 hover:bg-white/10'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
