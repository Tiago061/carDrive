import React, { useState } from 'react';
import { 
  Car, 
  Search, 
  Filter, 
  Grid, 
  List, 
  User, 
  Wrench, 
  CheckCircle2, 
  Clock, 
  X,
  Plus,
  ChevronRight,
  ShieldCheck,
  FileText,
  Camera,
  Layers
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Vehicle } from '../../types';

export const VehiclesView: React.FC = () => {
  const { 
    vehicles, 
    selectedVehicle, 
    setSelectedVehicle,
    workOrders,
    appointments
  } = useApp();

  const [displayMode, setDisplayMode] = useState<'grid' | 'table'>('grid');
  const [makeFilter, setMakeFilter] = useState<string>('todas');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeDetailTab, setActiveDetailTab] = useState<'visao_geral' | 'historico' | 'os' | 'fotos' | 'documentos'>('visao_geral');

  const filteredVehicles = vehicles.filter(v => {
    const matchesMake = makeFilter === 'todas' || v.make.toLowerCase() === makeFilter.toLowerCase();
    const matchesStatus = statusFilter === 'todos' || v.status === statusFilter;
    const matchesQuery = 
      v.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMake && matchesStatus && matchesQuery;
  });

  const vehicleOSList = selectedVehicle 
    ? workOrders.filter(w => w.vehiclePlate === selectedVehicle.licensePlate)
    : [];

  const vehicleApptList = selectedVehicle
    ? appointments.filter(a => a.vehiclePlate === selectedVehicle.licensePlate)
    : [];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Controls Strip */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Garagem de Veículos</h2>
            <p className="text-xs text-[#979CA8]">Listagem completa de hipercarros, esportivos e automóveis cadastrados</p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="p-1 rounded-xl bg-[#111214] border border-[#252830] flex items-center gap-1">
              <button
                onClick={() => setDisplayMode('grid')}
                className={`p-2 rounded-lg transition-all ${displayMode === 'grid' ? 'bg-[#356DFF] text-white shadow-glow-blue-sm' : 'text-[#979CA8]'}`}
                title="Visualização em Grid"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDisplayMode('table')}
                className={`p-2 rounded-lg transition-all ${displayMode === 'table' ? 'bg-[#356DFF] text-white shadow-glow-blue-sm' : 'text-[#979CA8]'}`}
                title="Visualização em Tabela"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search & Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#252830]">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#979CA8]" />
            <input
              type="text"
              placeholder="Buscar por placa, modelo ou dono..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#111214] border border-[#252830] rounded-xl text-xs text-white placeholder-[#979CA8] outline-none focus:border-[#356DFF]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[#979CA8] text-[10px] font-bold uppercase">Marca:</span>
            {['todas', 'Porsche', 'Audi', 'BMW', 'Mercedes-AMG'].map(m => (
              <button
                key={m}
                onClick={() => setMakeFilter(m)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  makeFilter === m
                    ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/40'
                    : 'bg-[#111214] text-[#979CA8] border border-[#252830]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* GRID VIEW */}
      {displayMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVehicles.map(v => (
            <div
              key={v.id}
              onClick={() => setSelectedVehicle(v)}
              className="rounded-2xl bg-[#1D1F24] border border-[#252830] overflow-hidden hover:border-[#356DFF] transition-all cursor-pointer glow-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img src={v.photoUrl} alt={v.model} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1D1F24] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold font-mono bg-[#111214]/90 backdrop-blur-md text-white border border-white/10">
                    {v.licensePlate}
                  </span>
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    v.status === 'Na Oficina' ? 'bg-[#36C98F] text-white' : 'bg-[#356DFF] text-white'
                  }`}>
                    {v.status}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-bold text-white font-heading">{v.make} {v.model}</h3>
                  <p className="text-xs text-[#979CA8]">Proprietário: <strong className="text-white">{v.ownerName}</strong></p>
                  <p className="text-[11px] text-[#979CA8]">{v.color} • {v.year} • {v.km.toLocaleString('pt-BR')} KM</p>
                </div>
              </div>

              <div className="p-4 border-t border-[#252830] bg-[#181A1E]/50 flex items-center justify-between text-xs">
                <span className="text-[#979CA8]">Último serviço:</span>
                <span className="font-semibold text-[#5B8CFF] truncate max-w-[150px]">{v.lastService}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TABLE VIEW */}
      {displayMode === 'table' && (
        <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#252830] text-[10px] uppercase font-bold text-[#979CA8]">
                <th className="py-3 px-4">Veículo</th>
                <th className="py-3 px-4">Placa</th>
                <th className="py-3 px-4">Proprietário</th>
                <th className="py-3 px-4">Quilometragem</th>
                <th className="py-3 px-4">Status Atual</th>
                <th className="py-3 px-4">Último Serviço</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252830] text-xs">
              {filteredVehicles.map(v => (
                <tr key={v.id} onClick={() => setSelectedVehicle(v)} className="hover:bg-[#181A1E] cursor-pointer transition-colors">
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img src={v.photoUrl} alt={v.model} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="font-bold text-white">{v.make} {v.model}</p>
                      <p className="text-[10px] text-[#979CA8]">{v.color} • {v.year}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono font-bold text-[#5B8CFF]">{v.licensePlate}</td>
                  <td className="py-3 px-4 text-white">{v.ownerName}</td>
                  <td className="py-3 px-4 text-[#979CA8]">{v.km.toLocaleString('pt-BR')} KM</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#36C98F]/20 text-[#36C98F]">
                      {v.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#979CA8]">{v.lastService}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-[#356DFF] hover:underline font-bold text-xs">Ver Ficha</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* VEHICLE DETAILS DRAWER / MODAL WITH TIMELINE */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181A1E] border border-[#252830] w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden glass-modal">
            {/* Header */}
            <div className="relative h-56 overflow-hidden">
              <img src={selectedVehicle.photoUrl} alt={selectedVehicle.model} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181A1E] via-[#181A1E]/60 to-transparent" />
              <button
                onClick={() => setSelectedVehicle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6">
                <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#356DFF] text-white shadow-glow-blue-sm">
                  {selectedVehicle.licensePlate}
                </span>
                <h2 className="text-2xl font-extrabold text-white font-heading mt-1">
                  {selectedVehicle.make} {selectedVehicle.model}
                </h2>
                <p className="text-xs text-[#979CA8]">Proprietário: {selectedVehicle.ownerName} ({selectedVehicle.ownerPhone})</p>
              </div>
            </div>

            {/* Abas */}
            <div className="px-6 border-b border-[#252830] flex gap-4 overflow-x-auto text-xs font-bold">
              {[
                { id: 'visao_geral', label: 'Visão Geral & Timeline' },
                { id: 'historico', label: 'Histórico de Serviços' },
                { id: 'os', label: 'Ordens de Serviço' },
                { id: 'fotos', label: 'Fotos Antes/Depois' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveDetailTab(tab.id as any)}
                  className={`py-3 border-b-2 transition-all ${
                    activeDetailTab === tab.id
                      ? 'border-[#356DFF] text-[#5B8CFF]'
                      : 'border-transparent text-[#979CA8] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {activeDetailTab === 'visao_geral' && (
                <div className="space-y-6">
                  {/* Vehicle Specs Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                      <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Ano / Modelo</span>
                      <strong className="text-white">{selectedVehicle.year}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                      <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Quilometragem</span>
                      <strong className="text-white">{selectedVehicle.km.toLocaleString('pt-BR')} KM</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                      <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Cor Externa</span>
                      <strong className="text-white">{selectedVehicle.color}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                      <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Chassi / VIN</span>
                      <strong className="text-white font-mono text-[11px]">{selectedVehicle.vin}</strong>
                    </div>
                  </div>

                  {/* Passagem do Veículo Timeline */}
                  <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#356DFF]" /> Linha do Tempo da Passagem Atual
                    </h4>

                    <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#252830]">
                      {selectedVehicle.timeline.map((event, idx) => (
                        <div key={idx} className="relative pl-7">
                          <span className={`absolute left-1 top-1 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            event.completed ? 'bg-[#36C98F] text-white' : event.active ? 'bg-[#356DFF] text-white animate-pulse' : 'bg-[#252830] text-[#979CA8]'
                          }`}>
                            {event.completed ? '✓' : idx + 1}
                          </span>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-xs font-bold text-white">{event.title}</h5>
                              <span className="text-[10px] font-mono text-[#5B8CFF]">{event.timestamp}</span>
                            </div>
                            <p className="text-[11px] text-[#979CA8]">{event.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeDetailTab === 'historico' && (
                <div className="space-y-3 text-xs">
                  <p className="text-[#979CA8]">Histórico completo das visitas anteriores deste veículo:</p>
                  <div className="p-4 rounded-xl bg-[#1D1F24] border border-[#252830] flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">Polimento Técnico & Proteção Cerâmica 9H</p>
                      <p className="text-[10px] text-[#979CA8]">Realizado em 14/01/2026 • Garantia de 3 Anos</p>
                    </div>
                    <span className="font-mono font-bold text-[#36C98F]">R$ 4.800,00</span>
                  </div>
                </div>
              )}

              {activeDetailTab === 'os' && (
                <div className="space-y-3 text-xs">
                  {vehicleOSList.length > 0 ? (
                    vehicleOSList.map(wo => (
                      <div key={wo.id} className="p-4 rounded-xl bg-[#1D1F24] border border-[#252830] flex items-center justify-between">
                        <div>
                          <span className="font-mono font-bold text-[#356DFF]">{wo.orderNumber}</span>
                          <p className="font-bold text-white mt-0.5">{wo.status}</p>
                        </div>
                        <span className="font-mono font-bold text-[#36C98F]">R$ {wo.finalAmount.toLocaleString('pt-BR')}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-[#979CA8] text-center py-6">Nenhuma Ordem de Serviço anterior.</p>
                  )}
                </div>
              )}

              {activeDetailTab === 'fotos' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs font-bold text-white block mb-2">Vistoria de Entrada</span>
                    <img src={selectedVehicle.photoUrl} alt="Entrada" className="rounded-xl object-cover h-44 w-full border border-[#252830]" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block mb-2">Processo de Detalhamento</span>
                    <img src="/assets/detail_ceramic.png" alt="Processo" className="rounded-xl object-cover h-44 w-full border border-[#252830]" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
