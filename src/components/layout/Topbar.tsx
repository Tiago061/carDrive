import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Bell, 
  Building2, 
  Menu, 
  Car, 
  User, 
  FileText, 
  CheckCircle2, 
  X,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockUnits } from '../../mock/mockData';

interface TopbarProps {
  onOpenMobileMenu: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ onOpenMobileMenu }) => {
  const { 
    currentView, 
    setCurrentView,
    selectedUnitId, 
    setSelectedUnitId,
    searchQuery,
    setSearchQuery,
    setIsNewAppointmentModalOpen,
    vehicles,
    clients,
    workOrders,
    alerts,
    setSelectedVehicle,
    setSelectedWorkOrder,
    setSelectedClient
  } = useApp();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const getTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Visão Geral Operacional';
      case 'agenda': return 'Agenda & Marcações';
      case 'veiculos': return 'Garagem de Veículos';
      case 'clientes': return 'CRM de Clientes';
      case 'os': return 'Ordens de Serviço';
      case 'servicos': return 'Catálogo de Serviços';
      case 'financeiro': return 'Gestão Financeira';
      case 'relatorios': return 'Relatórios & Performance';
      case 'equipe': return 'Equipe & Especialistas';
      case 'configuracoes': return 'Configurações do Sistema';
      case 'portal_cliente': return 'Portal do Cliente (Acompanhamento)';
      default: return 'Max Garage';
    }
  };

  const selectedUnit = mockUnits.find(u => u.id === selectedUnitId) || mockUnits[0];

  // Search Results filtering
  const filteredVehicles = searchQuery.trim() 
    ? vehicles.filter(v => 
        v.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.ownerName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const filteredClients = searchQuery.trim()
    ? clients.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.cpf.includes(searchQuery) ||
        c.phone.includes(searchQuery)
      )
    : [];

  const filteredOS = searchQuery.trim()
    ? workOrders.filter(w =>
        w.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.clientName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const hasSearchResults = filteredVehicles.length > 0 || filteredClients.length > 0 || filteredOS.length > 0;

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-20 bg-[#111214]/90 backdrop-blur-md border-b border-[#252830] px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left Title & Mobile Menu Button */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="p-2.5 rounded-xl bg-[#181A1E] border border-[#252830] text-[#979CA8] hover:text-white lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-wide font-heading">
            {getTitle()}
          </h1>
          <p className="text-xs text-[#979CA8] hidden sm:block">
            {selectedUnit.name} • Operação em Tempo Real
          </p>
        </div>
      </div>

      {/* Center Global Search Bar */}
      <div className="relative flex-1 max-w-md hidden md:block" ref={searchRef}>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#979CA8]" />
          <input
            type="text"
            placeholder="Buscar por placa, cliente, modelo ou OS..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            className="w-full pl-10 pr-9 py-2.5 bg-[#181A1E] border border-[#252830] focus:border-[#356DFF] rounded-xl text-xs sm:text-sm text-white placeholder-[#979CA8] outline-none transition-all shadow-inner focus:shadow-glow-blue-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#979CA8] hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Global Search Results Dropdown */}
        {isSearchFocused && searchQuery.trim() !== '' && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#181A1E] border border-[#252830] rounded-2xl shadow-2xl p-3 z-50 max-h-96 overflow-y-auto space-y-3 glass-panel">
            {!hasSearchResults && (
              <div className="py-6 text-center text-[#979CA8] text-xs">
                Nenhum resultado encontrado para "{searchQuery}"
              </div>
            )}

            {filteredVehicles.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B8CFF] px-2 block mb-1">
                  Veículos ({filteredVehicles.length})
                </span>
                {filteredVehicles.map(v => (
                  <button
                    key={v.id}
                    onClick={() => {
                      setSelectedVehicle(v);
                      setCurrentView('veiculos');
                      setIsSearchFocused(false);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#1D1F24] transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#252830] text-[#356DFF]">
                        <Car className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{v.make} {v.model}</p>
                        <p className="text-[10px] text-[#979CA8]">Placa: <span className="text-white font-mono">{v.licensePlate}</span> • {v.ownerName}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] rounded-full bg-[#356DFF]/10 text-[#5B8CFF] border border-[#356DFF]/20">
                      {v.status}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {filteredClients.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B8CFF] px-2 block mb-1">
                  Clientes ({filteredClients.length})
                </span>
                {filteredClients.map(c => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setSelectedClient(c);
                      setCurrentView('clientes');
                      setIsSearchFocused(false);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#1D1F24] transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#252830] text-[#36C98F]">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{c.name}</p>
                        <p className="text-[10px] text-[#979CA8]">{c.phone} • {c.cpf}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#979CA8]">
                      {c.vehiclesCount} veículo(s)
                    </span>
                  </button>
                ))}
              </div>
            )}

            {filteredOS.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5B8CFF] px-2 block mb-1">
                  Ordens de Serviço ({filteredOS.length})
                </span>
                {filteredOS.map(w => (
                  <button
                    key={w.id}
                    onClick={() => {
                      setSelectedWorkOrder(w);
                      setCurrentView('os');
                      setIsSearchFocused(false);
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-[#1D1F24] transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-[#252830] text-[#F0B84B]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">{w.orderNumber} - {w.vehicleModel}</p>
                        <p className="text-[10px] text-[#979CA8]">{w.clientName} • Placa: {w.vehiclePlate}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#356DFF]">
                      R$ {w.finalAmount.toLocaleString('pt-BR')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Unit Switcher */}
        <div className="relative">
          <button
            onClick={() => setIsUnitDropdownOpen(!isUnitDropdownOpen)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#181A1E] border border-[#252830] hover:border-[#356DFF] text-xs text-white transition-all"
          >
            <Building2 className="w-3.5 h-3.5 text-[#5B8CFF]" />
            <span className="hidden sm:inline font-medium">{selectedUnit.name}</span>
            <ChevronDown className="w-3 h-3 text-[#979CA8]" />
          </button>

          {isUnitDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-[#181A1E] border border-[#252830] rounded-xl shadow-xl p-1 z-50">
              {mockUnits.map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    setSelectedUnitId(u.id);
                    setIsUnitDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between ${
                    selectedUnitId === u.id
                      ? 'bg-[#356DFF]/10 text-[#5B8CFF] font-bold'
                      : 'text-[#979CA8] hover:bg-[#1D1F24] hover:text-white'
                  }`}
                >
                  <span>{u.name}</span>
                  {selectedUnitId === u.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2.5 rounded-xl bg-[#181A1E] border border-[#252830] text-[#979CA8] hover:text-white transition-colors"
            aria-label="Notificações"
          >
            <Bell className="w-4 h-4" />
            {alerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F06464] animate-ping" />
            )}
            {alerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F06464]" />
            )}
          </button>

          {/* Notification Panel */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-[#181A1E] border border-[#252830] rounded-2xl shadow-2xl p-4 z-50 glass-panel">
              <div className="flex items-center justify-between border-b border-[#252830] pb-2 mb-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Alertas Operacionais</h3>
                <span className="text-[10px] bg-[#356DFF]/20 text-[#5B8CFF] px-2 py-0.5 rounded-full font-bold">
                  {alerts.length} ativos
                </span>
              </div>

              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {alerts.map(a => (
                  <div key={a.id} className="p-2.5 rounded-xl bg-[#1D1F24] border border-[#252830]">
                    <div className="flex items-center justify-between text-[11px] font-bold text-white">
                      <span>{a.title}</span>
                      <span className="text-[9px] text-[#979CA8]">{a.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-[#979CA8] mt-1">{a.description}</p>
                    {a.vehiclePlate && (
                      <span className="inline-block mt-2 px-2 py-0.5 rounded text-[9px] font-mono bg-[#111214] text-[#5B8CFF] border border-[#252830]">
                        Placa: {a.vehiclePlate}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Primary Action Button: Novo Agendamento */}
        <button
          onClick={() => setIsNewAppointmentModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#356DFF] to-[#1D4ED8] hover:from-[#5B8CFF] hover:to-[#356DFF] text-white text-xs font-bold shadow-glow-blue transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Novo Agendamento</span>
        </button>
      </div>
    </header>
  );
};
