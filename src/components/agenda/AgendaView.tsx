import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Filter, 
  Plus, 
  Search, 
  User, 
  Car, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Phone, 
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Appointment, AppointmentStatus } from '../../types';

export const AgendaView: React.FC = () => {
  const { 
    appointments, 
    setIsNewAppointmentModalOpen, 
    updateAppointmentStatus,
    addWorkOrder,
    setSelectedAppointment,
    selectedAppointment,
    setCurrentView
  } = useApp();

  const [viewMode, setViewMode] = useState<'dia' | 'semana' | 'mes'>('dia');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredAppointments = appointments.filter(a => {
    const matchesStatus = statusFilter === 'todos' || a.status === statusFilter;
    const matchesSearch = 
      a.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.vehicleModel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.vehiclePlate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.clientPhone.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  const handleConvertToOS = (ap: Appointment) => {
    addWorkOrder({
      clientId: ap.clientId,
      clientName: ap.clientName,
      clientPhone: ap.clientPhone,
      vehicleId: ap.vehicleId,
      vehicleModel: ap.vehicleModel,
      vehiclePlate: ap.vehiclePlate,
      vehicleKm: 5000,
      technicianName: ap.technicianName,
      entryDate: `${ap.date} ${ap.time}`,
      deliveryEstimate: `${ap.date} 18:00`,
      status: 'Em Execução',
      items: ap.serviceNames.map((name, idx) => ({
        id: `it_${idx}`,
        name,
        category: 'Serviço',
        quantity: 1,
        unitPrice: ap.estimatedValue / ap.serviceNames.length,
        totalPrice: ap.estimatedValue / ap.serviceNames.length
      })),
      checklist: [
        { id: 'c1', category: 'Inspeção', label: 'Vistoria de entrada efetuada', checked: true }
      ],
      beforePhotos: ['/assets/hero_porsche.png'],
      afterPhotos: [],
      totalAmount: ap.estimatedValue,
      discount: 0,
      finalAmount: ap.estimatedValue,
      paymentMethod: 'PIX',
      paymentStatus: 'Pendente',
      clientApproved: true,
      progressPercent: 10
    });

    updateAppointmentStatus(ap.id, 'Em Atendimento');
    setSelectedAppointment(null);
    setCurrentView('os');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Filter Controls */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Agenda da Oficina</h2>
            <p className="text-xs text-[#979CA8]">Gerencie horários, técnicos e presença de clientes</p>
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="p-1 rounded-xl bg-[#111214] border border-[#252830] flex items-center gap-1">
              {(['dia', 'semana', 'mes'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                    viewMode === mode
                      ? 'bg-[#356DFF] text-white shadow-glow-blue-sm'
                      : 'text-[#979CA8] hover:text-white'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsNewAppointmentModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Agendamento</span>
            </button>
          </div>
        </div>

        {/* Search & Status Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#252830]">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#979CA8]" />
            <input
              type="text"
              placeholder="Filtrar por cliente, placa ou modelo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-[#111214] border border-[#252830] rounded-xl text-xs text-white placeholder-[#979CA8] outline-none focus:border-[#356DFF]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[#979CA8] text-[10px] font-bold uppercase">Status:</span>
            {['todos', 'Pendente', 'Confirmado', 'Cliente Chegou', 'Em Atendimento', 'Finalizado'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                  statusFilter === st
                    ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/40'
                    : 'bg-[#111214] text-[#979CA8] hover:text-white border border-[#252830]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Agenda Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAppointments.map((ap) => {
          const isSelected = selectedAppointment?.id === ap.id;
          return (
            <div
              key={ap.id}
              onClick={() => setSelectedAppointment(ap)}
              className={`p-5 rounded-2xl bg-[#1D1F24] border cursor-pointer transition-all space-y-3 glow-card-hover ${
                isSelected
                  ? 'border-[#356DFF] shadow-glow-blue'
                  : 'border-[#252830] hover:border-[#356DFF]/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#356DFF] bg-[#356DFF]/10 px-2 py-0.5 rounded border border-[#356DFF]/20">
                  {ap.time} • {ap.durationMinutes} min
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  ap.status === 'Em Atendimento'
                    ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/30'
                    : ap.status === 'Cliente Chegou'
                    ? 'bg-[#36C98F]/20 text-[#36C98F] border border-[#36C98F]/30'
                    : 'bg-[#F0B84B]/20 text-[#F0B84B] border border-[#F0B84B]/30'
                }`}>
                  {ap.status}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">{ap.vehicleModel}</h3>
                <p className="text-xs text-[#979CA8] flex items-center gap-1 mt-0.5">
                  <User className="w-3 h-3 text-[#5B8CFF]" /> {ap.clientName} • <span className="font-mono text-white">{ap.vehiclePlate}</span>
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-[#181A1E] text-xs text-[#979CA8] space-y-1">
                <span className="text-[10px] uppercase font-bold text-[#5B8CFF] block">Serviços Solicitados</span>
                <p className="text-white font-medium">{ap.serviceNames.join(', ')}</p>
              </div>

              <div className="pt-2 border-t border-[#252830] flex items-center justify-between text-xs">
                <span className="text-[#979CA8]">Técnico: <strong className="text-white">{ap.technicianName}</strong></span>
                <span className="font-mono font-bold text-[#36C98F]">R$ {ap.estimatedValue.toLocaleString('pt-BR')}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Drawer Panel for Selected Appointment Details */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#181A1E] border-l border-[#252830] p-6 flex flex-col justify-between overflow-y-auto shadow-2xl glass-modal">
            <div className="space-y-6">
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#252830] pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#356DFF] tracking-wider">Painel do Agendamento</span>
                  <h3 className="text-lg font-bold text-white font-heading">{selectedAppointment.vehicleModel}</h3>
                </div>
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="p-2 rounded-xl text-[#979CA8] hover:text-white hover:bg-[#1D1F24]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Selector Badge */}
              <div className="p-4 rounded-xl bg-[#1D1F24] border border-[#252830] space-y-2">
                <span className="text-[10px] uppercase font-bold text-[#979CA8]">Alterar Status da Marcação</span>
                <select
                  value={selectedAppointment.status}
                  onChange={(e) => updateAppointmentStatus(selectedAppointment.id, e.target.value as AppointmentStatus)}
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-xs text-white font-bold outline-none"
                >
                  {['Pendente', 'Confirmado', 'Cliente Chegou', 'Em Atendimento', 'Finalizado', 'Cancelado', 'Não Compareceu'].map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Details Info */}
              <div className="space-y-4 text-xs">
                <div className="p-3.5 rounded-xl bg-[#1D1F24] border border-[#252830] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#5B8CFF]">Informações do Cliente</span>
                  <p className="font-bold text-white text-sm">{selectedAppointment.clientName}</p>
                  <p className="text-[#979CA8] flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#36C98F]" /> {selectedAppointment.clientPhone}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1D1F24] border border-[#252830] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#5B8CFF]">Dados do Atendimento</span>
                  <div className="grid grid-cols-2 gap-2 text-white">
                    <div>
                      <span className="text-[#979CA8] block text-[10px]">Data & Hora</span>
                      <strong>{selectedAppointment.date} às {selectedAppointment.time}</strong>
                    </div>
                    <div>
                      <span className="text-[#979CA8] block text-[10px]">Placa do Veículo</span>
                      <strong className="font-mono text-[#356DFF]">{selectedAppointment.vehiclePlate}</strong>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1D1F24] border border-[#252830] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#5B8CFF]">Observações da Oficina</span>
                  <p className="text-[#979CA8] italic">
                    {selectedAppointment.observations || 'Nenhuma observação cadastrada.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#252830] space-y-2">
              <button
                onClick={() => handleConvertToOS(selectedAppointment)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#356DFF] to-[#1D4ED8] hover:from-[#5B8CFF] hover:to-[#356DFF] text-white text-xs font-bold shadow-glow-blue flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4" />
                <span>Gerar Ordem de Serviço (OS)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
