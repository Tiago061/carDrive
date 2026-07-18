import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Phone, 
  Mail, 
  Car, 
  DollarSign, 
  Calendar, 
  Plus, 
  X,
  FileText,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Client } from '../../types';

export const ClientsView: React.FC = () => {
  const { 
    clients, 
    selectedClient, 
    setSelectedClient,
    vehicles,
    workOrders,
    addClient
  } = useApp();

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New Client Form
  const [newClientName, setNewClientName] = useState<string>('');
  const [newClientCPF, setNewClientCPF] = useState<string>('');
  const [newClientPhone, setNewClientPhone] = useState<string>('');
  const [newClientEmail, setNewClientEmail] = useState<string>('');
  const [newClientNotes, setNewClientNotes] = useState<string>('');

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.cpf.includes(searchQuery) ||
    c.phone.includes(searchQuery) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const clientVehicles = selectedClient
    ? vehicles.filter(v => v.ownerId === selectedClient.id || v.ownerName === selectedClient.name)
    : [];

  const clientOSList = selectedClient
    ? workOrders.filter(w => w.clientId === selectedClient.id || w.clientName === selectedClient.name)
    : [];

  const handleCreateClient = () => {
    if (!newClientName || !newClientPhone) return;

    addClient({
      name: newClientName,
      cpf: newClientCPF || '000.000.000-00',
      phone: newClientPhone,
      email: newClientEmail || 'cliente@exemplo.com.br',
      totalSpent: 0,
      totalVisits: 1,
      vehiclesCount: 0,
      lastVisit: 'Hoje',
      notes: newClientNotes
    });

    setIsAddModalOpen(false);
    setNewClientName('');
    setNewClientCPF('');
    setNewClientPhone('');
    setNewClientEmail('');
    setNewClientNotes('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Controls */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">CRM de Clientes</h2>
            <p className="text-xs text-[#979CA8]">Gestão do perfil VIP de proprietários e histórico de consumo</p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Cliente</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative max-w-md pt-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#979CA8]" />
          <input
            type="text"
            placeholder="Pesquisar cliente por nome, CPF, telefone ou e-mail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#111214] border border-[#252830] rounded-xl text-xs text-white placeholder-[#979CA8] outline-none focus:border-[#356DFF]"
          />
        </div>
      </div>

      {/* Clients Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredClients.map(c => (
          <div
            key={c.id}
            onClick={() => setSelectedClient(c)}
            className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] hover:border-[#356DFF] transition-all cursor-pointer glow-card-hover flex flex-col justify-between space-y-4"
          >
            <div className="flex items-start gap-3.5">
              <img
                src={c.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                alt={c.name}
                className="w-12 h-12 rounded-2xl object-cover border border-[#252830]"
              />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-white font-heading truncate">{c.name}</h3>
                <p className="text-xs text-[#979CA8] flex items-center gap-1 mt-0.5">
                  <Phone className="w-3 h-3 text-[#36C98F]" /> {c.phone}
                </p>
                <p className="text-[11px] text-[#979CA8] truncate">{c.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs p-2.5 rounded-xl bg-[#181A1E] border border-[#252830]">
              <div>
                <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Total Gasto</span>
                <span className="font-mono font-bold text-[#36C98F]">R$ {(c.totalSpent/1000).toFixed(1)}k</span>
              </div>
              <div>
                <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Visitas</span>
                <span className="font-mono font-bold text-white">{c.totalVisits}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Veículos</span>
                <span className="font-mono font-bold text-[#5B8CFF]">{c.vehiclesCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CLIENT PROFILE MODAL */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181A1E] border border-[#252830] w-full max-w-3xl rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden glass-modal">
            {/* Header */}
            <div className="p-6 border-b border-[#252830] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedClient.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
                  alt={selectedClient.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-[#356DFF]"
                />
                <div>
                  <h3 className="text-lg font-bold text-white font-heading">{selectedClient.name}</h3>
                  <p className="text-xs text-[#979CA8]">CPF: {selectedClient.cpf} • Tel: {selectedClient.phone}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedClient(null)}
                className="p-2 rounded-xl text-[#979CA8] hover:text-white hover:bg-[#1D1F24]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">LTV (Total Gasto)</span>
                  <strong className="text-sm font-mono text-[#36C98F]">R$ {selectedClient.totalSpent.toLocaleString('pt-BR')}</strong>
                </div>
                <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Última Visita</span>
                  <strong className="text-white">{selectedClient.lastVisit}</strong>
                </div>
                <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Próximo Agendamento</span>
                  <strong className="text-[#5B8CFF]">{selectedClient.nextAppointment || 'Nenhum'}</strong>
                </div>
                <div className="p-3 rounded-xl bg-[#1D1F24] border border-[#252830]">
                  <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Carros Registrados</span>
                  <strong className="text-white">{clientVehicles.length} Veículos</strong>
                </div>
              </div>

              {/* Linked Vehicles */}
              <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#356DFF]" /> Veículos Vinculados
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clientVehicles.map(v => (
                    <div key={v.id} className="p-3 rounded-xl bg-[#181A1E] border border-[#252830] flex items-center gap-3">
                      <img src={v.photoUrl} alt={v.model} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <p className="font-bold text-white">{v.make} {v.model}</p>
                        <p className="text-[10px] font-mono text-[#5B8CFF]">{v.licensePlate}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal Notes */}
              <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#F0B84B]" /> Observações Internas VIP
                </h4>
                <p className="text-[#979CA8] italic leading-relaxed">
                  {selectedClient.notes || 'Nenhuma observação interna registrada para este cliente.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NEW CLIENT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181A1E] border border-[#252830] w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl glass-modal">
            <div className="flex items-center justify-between border-b border-[#252830] pb-3">
              <h3 className="text-sm font-bold text-white font-heading">Cadastrar Novo Cliente</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#979CA8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#979CA8] block mb-1">Nome Completo *</label>
                <input
                  type="text"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  placeholder="Ex: Carlos Eduardo Silva"
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none focus:border-[#356DFF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[#979CA8] block mb-1">CPF</label>
                  <input
                    type="text"
                    value={newClientCPF}
                    onChange={(e) => setNewClientCPF(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#979CA8] block mb-1">Telefone / WhatsApp *</label>
                  <input
                    type="text"
                    value={newClientPhone}
                    onChange={(e) => setNewClientPhone(e.target.value)}
                    placeholder="(11) 99999-8888"
                    className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#979CA8] block mb-1">E-mail</label>
                <input
                  type="email"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  placeholder="cliente@email.com"
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                />
              </div>

              <div>
                <label className="text-[#979CA8] block mb-1">Observações Internas</label>
                <textarea
                  rows={2}
                  value={newClientNotes}
                  onChange={(e) => setNewClientNotes(e.target.value)}
                  placeholder="Preferências do cliente..."
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleCreateClient}
              className="w-full py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue"
            >
              Salvar Cadastro
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
