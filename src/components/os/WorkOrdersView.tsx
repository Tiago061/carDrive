import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  User, 
  Car, 
  Plus, 
  Camera, 
  Wrench, 
  DollarSign, 
  ShieldCheck, 
  X,
  CheckSquare,
  Square
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WorkOrder, WorkOrderStatus } from '../../types';

export const WorkOrdersView: React.FC = () => {
  const { 
    workOrders, 
    selectedWorkOrder, 
    setSelectedWorkOrder,
    updateWorkOrderStatus,
    approveWorkOrderClient
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredOrders = workOrders.filter(w => {
    const matchesStatus = statusFilter === 'todos' || w.status === statusFilter;
    const matchesSearch = 
      w.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.vehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.vehicleModel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Filters */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Ordens de Serviço (OS)</h2>
            <p className="text-xs text-[#979CA8]">Controle operacional detalhado de execuções, peças e aprovações</p>
          </div>
        </div>

        {/* Search & Status Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#252830]">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#979CA8]" />
            <input
              type="text"
              placeholder="Buscar por OS, placa ou cliente..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#111214] border border-[#252830] rounded-xl text-xs text-white placeholder-[#979CA8] outline-none focus:border-[#356DFF]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[#979CA8] text-[10px] font-bold uppercase">Status OS:</span>
            {['todos', 'Em Execução', 'Aguardando Peça', 'Finalizada', 'Aprovada'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  statusFilter === st
                    ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/40'
                    : 'bg-[#111214] text-[#979CA8] border border-[#252830]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* OS Table / List */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#252830] text-[10px] uppercase font-bold text-[#979CA8]">
              <th className="py-3 px-4">Número OS</th>
              <th className="py-3 px-4">Veículo & Placa</th>
              <th className="py-3 px-4">Cliente</th>
              <th className="py-3 px-4">Técnico Responsável</th>
              <th className="py-3 px-4">Entrada / Previsão</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Valor Final</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#252830] text-xs">
            {filteredOrders.map(wo => (
              <tr 
                key={wo.id} 
                onClick={() => setSelectedWorkOrder(wo)}
                className="hover:bg-[#181A1E] cursor-pointer transition-colors"
              >
                <td className="py-3.5 px-4 font-mono font-bold text-white">{wo.orderNumber}</td>
                <td className="py-3.5 px-4">
                  <p className="font-bold text-white">{wo.vehicleModel}</p>
                  <p className="text-[10px] font-mono text-[#5B8CFF]">{wo.vehiclePlate}</p>
                </td>
                <td className="py-3.5 px-4 text-[#979CA8]">{wo.clientName}</td>
                <td className="py-3.5 px-4 text-white">{wo.technicianName}</td>
                <td className="py-3.5 px-4 text-[11px] text-[#979CA8]">
                  <p>{wo.entryDate}</p>
                  <p className="text-[#356DFF]">Entrega: {wo.deliveryEstimate.split(' ')[1] || wo.deliveryEstimate}</p>
                </td>
                <td className="py-3.5 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    wo.status === 'Em Execução' ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/30' :
                    wo.status === 'Aprovada' ? 'bg-[#36C98F]/20 text-[#36C98F] border border-[#36C98F]/30' :
                    'bg-[#F0B84B]/20 text-[#F0B84B] border border-[#F0B84B]/30'
                  }`}>
                    {wo.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right font-mono font-bold text-[#36C98F]">
                  R$ {wo.finalAmount.toLocaleString('pt-BR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DETAILED WORK ORDER MODAL */}
      {selectedWorkOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181A1E] border border-[#252830] w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden glass-modal">
            {/* Header */}
            <div className="p-6 border-b border-[#252830] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#356DFF]/20 text-[#356DFF] font-mono font-bold">
                  {selectedWorkOrder.orderNumber}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">{selectedWorkOrder.vehicleModel}</h3>
                  <p className="text-xs text-[#979CA8]">
                    Cliente: <strong className="text-white">{selectedWorkOrder.clientName}</strong> • Placa: <span className="font-mono text-[#5B8CFF]">{selectedWorkOrder.vehiclePlate}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedWorkOrder(null)}
                className="p-2 rounded-xl text-[#979CA8] hover:text-white hover:bg-[#1D1F24]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              {/* Progress Bar & Status Controls */}
              <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Progresso da Execução</span>
                  <span className="font-mono font-bold text-[#356DFF]">{selectedWorkOrder.progressPercent}% Concluído</span>
                </div>
                <div className="w-full bg-[#111214] h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-[#356DFF] to-[#00E5FF] h-full rounded-full transition-all duration-500" 
                    style={{ width: `${selectedWorkOrder.progressPercent}%` }} 
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <span className="text-[#979CA8]">Status Atual: <strong className="text-white">{selectedWorkOrder.status}</strong></span>
                  <div className="flex gap-2">
                    {['Em Execução', 'Pausada', 'Aguardando Peça', 'Finalizada'].map(st => (
                      <button
                        key={st}
                        onClick={() => updateWorkOrderStatus(selectedWorkOrder.id, st as WorkOrderStatus)}
                        className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                          selectedWorkOrder.status === st
                            ? 'bg-[#356DFF] text-white shadow-glow-blue-sm'
                            : 'bg-[#111214] text-[#979CA8] border border-[#252830] hover:text-white'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inspection Checklist */}
              <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#36C98F]" /> Checklist de Inspeção & Vistoria Inicial
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedWorkOrder.checklist.map(item => (
                    <div key={item.id} className="p-2.5 rounded-xl bg-[#181A1E] border border-[#252830] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#36C98F]" />
                        <span className="text-white font-semibold">{item.label}</span>
                      </div>
                      {item.notes && <span className="text-[10px] text-[#979CA8] italic">{item.notes}</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Items & Parts Table */}
              <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Serviços Contratados & Peças</h4>
                <div className="space-y-2">
                  {selectedWorkOrder.items.map(item => (
                    <div key={item.id} className="p-3 rounded-xl bg-[#181A1E] border border-[#252830] flex items-center justify-between">
                      <div>
                        <p className="font-bold text-white">{item.name}</p>
                        <span className="text-[10px] text-[#979CA8]">{item.category} • Qtd: {item.quantity}</span>
                      </div>
                      <span className="font-mono font-bold text-[#36C98F]">
                        R$ {item.totalPrice.toLocaleString('pt-BR')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#252830] flex justify-between text-sm font-bold">
                  <span className="text-white">Valor Total Final:</span>
                  <span className="font-mono text-[#36C98F]">R$ {selectedWorkOrder.finalAmount.toLocaleString('pt-BR')}</span>
                </div>
              </div>

              {/* Before & After Gallery */}
              <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[#5B8CFF]" /> Registros Fotográficos do Atendimento
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedWorkOrder.beforePhotos.map((url, idx) => (
                    <img key={idx} src={url} alt="Foto OS" className="rounded-xl object-cover h-32 w-full border border-[#252830]" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
