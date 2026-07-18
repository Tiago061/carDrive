import React, { useState } from 'react';
import { 
  X, 
  User, 
  Car, 
  Wrench, 
  Calendar as CalendarIcon, 
  Clock, 
  FileText, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Plus,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NewAppointmentModal: React.FC = () => {
  const { 
    isNewAppointmentModalOpen, 
    setIsNewAppointmentModalOpen,
    clients,
    vehicles,
    services,
    teamMembers,
    addAppointment,
    selectedUnitId
  } = useApp();

  const [step, setStep] = useState<number>(1);

  // Form State
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [date, setDate] = useState<string>('2026-07-19');
  const [time, setTime] = useState<string>('10:00');
  const [technicianName, setTechnicianName] = useState<string>(teamMembers[0]?.name || 'Lucas Silveira');
  const [observations, setObservations] = useState<string>('');

  if (!isNewAppointmentModalOpen) return null;

  const selectedClient = clients.find(c => c.id === selectedClientId);
  const selectedVehicle = vehicles.find(v => v.id === selectedVehicleId);
  const selectedServicesList = services.filter(s => selectedServiceIds.includes(s.id));

  const totalValue = selectedServicesList.reduce((acc, curr) => acc + curr.basePrice, 0);
  const totalDuration = selectedServicesList.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  const handleToggleService = (id: string) => {
    setSelectedServiceIds(prev => 
      prev.includes(id) ? prev.filter(sId => sId !== id) : [...prev, id]
    );
  };

  const handleFinish = () => {
    if (!selectedClient || !selectedVehicle || selectedServicesList.length === 0) return;

    addAppointment({
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientPhone: selectedClient.phone,
      vehicleId: selectedVehicle.id,
      vehicleModel: `${selectedVehicle.make} ${selectedVehicle.model}`,
      vehiclePlate: selectedVehicle.licensePlate,
      serviceNames: selectedServicesList.map(s => s.name),
      date,
      time,
      durationMinutes: totalDuration,
      technicianName,
      observations,
      estimatedValue: totalValue,
      status: 'Pendente',
      unitId: selectedUnitId
    });

    setIsNewAppointmentModalOpen(false);
    setStep(1);
    setSelectedClientId('');
    setSelectedVehicleId('');
    setSelectedServiceIds([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#181A1E] border border-[#252830] w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden glass-modal">
        {/* Modal Header */}
        <div className="p-6 border-b border-[#252830] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#356DFF]/20 text-[#356DFF] flex items-center justify-center border border-[#356DFF]/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">Novo Agendamento</h3>
              <p className="text-xs text-[#979CA8]">Passo {step} de 6 • Configuração do atendimento</p>
            </div>
          </div>
          <button
            onClick={() => setIsNewAppointmentModalOpen(false)}
            className="p-2 rounded-xl text-[#979CA8] hover:text-white hover:bg-[#1D1F24] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps Tracker Bar */}
        <div className="px-6 py-3 bg-[#111214] border-b border-[#252830] flex items-center justify-between gap-2 overflow-x-auto text-xs">
          {['Cliente', 'Veículo', 'Serviços', 'Data & Horário', 'Detalhes', 'Confirmação'].map((name, idx) => {
            const num = idx + 1;
            const isCurrent = step === num;
            const isDone = step > num;

            return (
              <div key={name} className="flex items-center gap-2 min-w-max">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                    isCurrent
                      ? 'bg-[#356DFF] text-white shadow-glow-blue-sm'
                      : isDone
                      ? 'bg-[#36C98F] text-white'
                      : 'bg-[#252830] text-[#979CA8]'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : num}
                </span>
                <span className={`font-semibold ${isCurrent ? 'text-white' : 'text-[#979CA8]'}`}>
                  {name}
                </span>
                {num < 6 && <ChevronRight className="w-3.5 h-3.5 text-[#252830]" />}
              </div>
            );
          })}
        </div>

        {/* Modal Body & Live Summary */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form Area (2 Colunas) */}
          <div className="lg:col-span-2 space-y-4">
            {/* ETAPA 1: CLIENTE */}
            {step === 1 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Etapa 1: Selecionar Cliente</h4>
                <p className="text-xs text-[#979CA8]">Escolha um cliente cadastrado ou selecione na lista abaixo:</p>

                <div className="space-y-2.5 max-h-72 overflow-y-auto">
                  {clients.map(c => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedClientId(c.id)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        selectedClientId === c.id
                          ? 'bg-[#356DFF]/15 border-[#356DFF] text-white shadow-glow-blue-sm'
                          : 'bg-[#1D1F24] border-[#252830] text-[#979CA8] hover:border-[#356DFF]/50 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#252830] flex items-center justify-center text-white font-bold text-xs">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{c.name}</p>
                          <p className="text-[10px] text-[#979CA8]">{c.phone} • {c.cpf}</p>
                        </div>
                      </div>
                      {selectedClientId === c.id && <CheckCircle2 className="w-4 h-4 text-[#356DFF]" />}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ETAPA 2: VEÍCULO */}
            {step === 2 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Etapa 2: Selecionar Veículo</h4>
                <p className="text-xs text-[#979CA8]">Escolha o veículo do cliente para o atendimento:</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {vehicles.map(v => (
                    <div
                      key={v.id}
                      onClick={() => setSelectedVehicleId(v.id)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                        selectedVehicleId === v.id
                          ? 'bg-[#356DFF]/15 border-[#356DFF] shadow-glow-blue-sm'
                          : 'bg-[#1D1F24] border-[#252830] hover:border-[#356DFF]/50'
                      }`}
                    >
                      <img src={v.photoUrl} alt={v.model} className="w-full h-24 object-cover rounded-xl mb-2" />
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-white">{v.make} {v.model}</p>
                        <span className="text-[10px] font-mono font-bold bg-[#111214] px-1.5 py-0.5 rounded text-white border border-[#252830]">
                          {v.licensePlate}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#979CA8] mt-1">{v.color} • {v.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ETAPA 3: SERVIÇOS */}
            {step === 3 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Etapa 3: Selecionar Serviços</h4>
                <p className="text-xs text-[#979CA8]">Escolha um ou mais serviços do catálogo:</p>

                <div className="space-y-2.5 max-h-80 overflow-y-auto">
                  {services.map(s => {
                    const isSelected = selectedServiceIds.includes(s.id);
                    return (
                      <div
                        key={s.id}
                        onClick={() => handleToggleService(s.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#356DFF]/15 border-[#356DFF] shadow-glow-blue-sm'
                            : 'bg-[#1D1F24] border-[#252830] hover:border-[#356DFF]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                            isSelected ? 'bg-[#356DFF] border-[#356DFF] text-white' : 'border-[#636A79]'
                          }`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white">{s.name}</p>
                            <p className="text-[10px] text-[#979CA8]">{s.category} • Duração estimada: {s.durationMinutes} min</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#36C98F]">
                          R$ {s.basePrice.toLocaleString('pt-BR')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ETAPA 4: DATA, HORÁRIO E TÉCNICO */}
            {step === 4 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Etapa 4: Data, Horário & Responsável</h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#979CA8] block mb-1">Data do Atendimento</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full p-3 bg-[#111214] border border-[#252830] focus:border-[#356DFF] rounded-xl text-xs text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#979CA8] block mb-1">Horário de Início</label>
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full p-3 bg-[#111214] border border-[#252830] focus:border-[#356DFF] rounded-xl text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#979CA8] block mb-1">Profissional Técnico Responsável</label>
                  <select
                    value={technicianName}
                    onChange={(e) => setTechnicianName(e.target.value)}
                    className="w-full p-3 bg-[#111214] border border-[#252830] focus:border-[#356DFF] rounded-xl text-xs text-white outline-none"
                  >
                    {teamMembers.map(m => (
                      <option key={m.id} value={m.name}>{m.name} ({m.role})</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* ETAPA 5: DETALHES & OBSERVAÇÕES */}
            {step === 5 && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Etapa 5: Observações & Anexos</h4>

                <div>
                  <label className="text-xs font-bold text-[#979CA8] block mb-1">Observações do Atendimento</label>
                  <textarea
                    rows={4}
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    placeholder="Especifique exigências do cliente, detalhes do estado do carro ou solicitações especiais..."
                    className="w-full p-3 bg-[#111214] border border-[#252830] focus:border-[#356DFF] rounded-xl text-xs text-white placeholder-[#979CA8] outline-none"
                  />
                </div>

                <div className="p-4 rounded-xl border border-dashed border-[#252830] text-center space-y-2">
                  <p className="text-xs font-bold text-white">Upload de Fotos de Vistoria (Opcional)</p>
                  <p className="text-[10px] text-[#979CA8]">Arraste fotos do veículo ou clique para selecionar</p>
                  <button className="px-3 py-1.5 rounded-lg bg-[#252830] text-[#5B8CFF] text-xs font-semibold hover:bg-[#356DFF] hover:text-white transition-colors">
                    Selecionar Imagens
                  </button>
                </div>
              </div>
            )}

            {/* ETAPA 6: CONFIRMAÇÃO */}
            {step === 6 && (
              <div className="space-y-4 text-center py-6">
                <div className="w-16 h-16 rounded-full bg-[#36C98F]/20 text-[#36C98F] flex items-center justify-center mx-auto ring-8 ring-[#36C98F]/10">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-extrabold text-white font-heading">Quase tudo pronto!</h4>
                <p className="text-xs text-[#979CA8] max-w-md mx-auto">
                  Revise o resumo ao lado antes de confirmar a gravação na agenda da oficina.
                </p>
              </div>
            )}
          </div>

          {/* Fixed Live Summary Panel (1 Coluna) */}
          <div className="p-5 rounded-2xl bg-[#111214] border border-[#252830] flex flex-col justify-between space-y-4">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-[#252830] pb-2 mb-3">
                Resumo do Agendamento
              </h4>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Cliente</span>
                  <p className="font-bold text-white">{selectedClient ? selectedClient.name : 'Não selecionado'}</p>
                </div>

                <div>
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Veículo</span>
                  <p className="font-bold text-white">{selectedVehicle ? `${selectedVehicle.make} ${selectedVehicle.model}` : 'Não selecionado'}</p>
                </div>

                <div>
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Serviços ({selectedServicesList.length})</span>
                  {selectedServicesList.length > 0 ? (
                    <ul className="list-disc list-inside text-[11px] text-[#5B8CFF] space-y-0.5 mt-1">
                      {selectedServicesList.map(s => <li key={s.id}>{s.name}</li>)}
                    </ul>
                  ) : (
                    <p className="text-[#979CA8]">Nenhum serviço</p>
                  )}
                </div>

                <div className="pt-2 border-t border-[#252830] flex justify-between">
                  <span className="text-[#979CA8]">Tempo Total:</span>
                  <span className="font-mono font-bold text-white">{totalDuration} min</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="font-bold text-white">Valor Estimado:</span>
                  <span className="font-mono font-bold text-[#36C98F]">R$ {totalValue.toLocaleString('pt-BR')}</span>
                </div>
              </div>
            </div>

            {/* Step Controls */}
            <div className="flex items-center gap-2 pt-4 border-t border-[#252830]">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-3 py-2 rounded-xl bg-[#1D1F24] border border-[#252830] text-[#979CA8] hover:text-white text-xs font-bold"
                >
                  Voltar
                </button>
              )}

              {step < 6 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={
                    (step === 1 && !selectedClientId) ||
                    (step === 2 && !selectedVehicleId) ||
                    (step === 3 && selectedServicesList.length === 0)
                  }
                  className="flex-1 py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] disabled:opacity-40 text-white text-xs font-bold shadow-glow-blue flex items-center justify-center gap-1 transition-all"
                >
                  <span>Próximo Passo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="flex-1 py-2.5 rounded-xl bg-[#36C98F] hover:bg-[#2fb37e] text-white text-xs font-bold shadow-2xl flex items-center justify-center gap-1 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirmar Agendamento</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
