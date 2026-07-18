import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Car, 
  Users, 
  FileText, 
  Wrench, 
  DollarSign, 
  BarChart3, 
  UserCheck, 
  Settings, 
  ShieldCheck,
  ChevronRight,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NavView } from '../../types';

interface NavItem {
  id: NavView;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

export const Sidebar: React.FC<{ isMobileOpen: boolean; setIsMobileOpen: (open: boolean) => void }> = ({
  isMobileOpen,
  setIsMobileOpen
}) => {
  const { currentView, setCurrentView, vehicles, appointments, workOrders } = useApp();

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Visão Geral', icon: LayoutDashboard },
    { id: 'agenda', label: 'Agenda', icon: Calendar, badge: appointments.filter(a => a.status === 'Em Atendimento' || a.status === 'Cliente Chegou').length },
    { id: 'veiculos', label: 'Veículos', icon: Car, badge: vehicles.filter(v => v.status === 'Na Oficina').length },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'os', label: 'Ordens de Serviço', icon: FileText, badge: workOrders.filter(w => w.status === 'Em Execução' || w.status === 'Aguardando Peça').length },
    { id: 'servicos', label: 'Serviços', icon: Wrench },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
    { id: 'relatorios', label: 'Relatórios', icon: BarChart3 },
    { id: 'equipe', label: 'Equipe', icon: UserCheck },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
  ];

  const handleNavClick = (id: NavView) => {
    setCurrentView(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-[#181A1E] border-r border-[#252830] flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-[#252830] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#356DFF] to-[#1D4ED8] flex items-center justify-center shadow-glow-blue">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-lg tracking-wider text-white">MAX</span>
                <span className="font-heading font-light text-lg tracking-wider text-[#5B8CFF]">GARAGE</span>
              </div>
              <span className="text-[10px] font-medium tracking-widest uppercase text-[#979CA8] flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-[#356DFF]" /> Studio & Performance
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="px-3 pb-2 text-[10px] font-bold tracking-widest text-[#636A79] uppercase">
            Menu Principal
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#356DFF] text-white shadow-glow-blue'
                    : 'text-[#979CA8] hover:text-white hover:bg-[#1D1F24]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-[#979CA8] group-hover:text-[#5B8CFF]'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 text-[11px] font-bold rounded-full transition-colors ${
                      isActive
                        ? 'bg-white text-[#356DFF]'
                        : 'bg-[#252830] text-[#5B8CFF] group-hover:bg-[#356DFF] group-hover:text-white'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Portal do Cliente Quick Toggle Footer */}
        <div className="p-3 border-t border-[#252830] bg-[#111214]/50">
          <button
            onClick={() => handleNavClick('portal_cliente')}
            className={`w-full p-3 rounded-xl border transition-all flex items-center justify-between group ${
              currentView === 'portal_cliente'
                ? 'bg-gradient-to-r from-[#356DFF]/20 to-[#00E5FF]/20 border-[#356DFF] text-white shadow-glow-blue-sm'
                : 'bg-[#1D1F24] border-[#252830] text-[#F5F7FA] hover:border-[#356DFF]/50'
            }`}
          >
            <div className="flex items-center gap-2.5 text-left">
              <div className="p-1.5 rounded-lg bg-[#356DFF]/10 text-[#5B8CFF]">
                <ExternalLink className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Portal do Cliente</p>
                <p className="text-[10px] text-[#979CA8]">Acompanhamento ao vivo</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#979CA8] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Logged User Info */}
          <div className="mt-3 pt-3 border-t border-[#252830]/60 flex items-center justify-between px-2">
            <div className="flex items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
                alt="Carlos Eduardo"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#356DFF]/40"
              />
              <div className="leading-tight">
                <p className="text-xs font-bold text-white">Carlos Eduardo</p>
                <p className="text-[10px] text-[#979CA8]">Gerente Geral</p>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#36C98F] animate-pulse" title="Online" />
          </div>
        </div>
      </aside>
    </>
  );
};
