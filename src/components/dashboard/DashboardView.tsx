import React from 'react';
import { 
  Calendar, 
  Car, 
  CheckCircle2, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp, 
  Clock, 
  Plus, 
  ArrowUpRight, 
  Wrench, 
  ShieldCheck, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const revenueData = [
  { month: 'Jan', receita: 98000 },
  { month: 'Fev', receita: 112000 },
  { month: 'Mar', receita: 105000 },
  { month: 'Abr', receita: 128000 },
  { month: 'Mai', receita: 134000 },
  { month: 'Jun', receita: 142000 },
  { month: 'Jul', receita: 148900 },
];

export const DashboardView: React.FC = () => {
  const { 
    setCurrentView, 
    setIsNewAppointmentModalOpen,
    appointments,
    vehicles,
    workOrders,
    services,
    alerts,
    setSelectedVehicle,
    setSelectedWorkOrder
  } = useApp();

  const todayAppointments = appointments.filter(a => a.date === '2026-07-18');
  const vehiclesInShop = vehicles.filter(v => v.status === 'Na Oficina' || v.status === 'Aguardando Peça');
  const activeOS = workOrders.filter(w => w.status === 'Em Execução' || w.status === 'Aguardando Peça');

  return (
    <div className="space-y-6 pb-12">
      {/* 1. HORIZONTAL HERO BANNER */}
      <div className="relative rounded-3xl overflow-hidden bg-[#181A1E] border border-[#252830] shadow-card min-h-[260px] flex flex-col justify-between p-6 sm:p-8">
        {/* Background Vehicle Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/hero_porsche.png"
            alt="Porsche 911 GT3 RS"
            className="w-full h-full object-cover object-right opacity-40 sm:opacity-50"
          />
          {/* Electric Blue Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-radial-blue opacity-70" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#356DFF]/15 border border-[#356DFF]/30 text-[#5B8CFF] text-xs font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" /> Painel Executivo Studio
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Controle total da sua operação automotiva.
          </h2>
          <p className="text-xs sm:text-sm text-[#979CA8] leading-relaxed">
            Acompanhe em tempo real a produtividade dos boxes, agendamentos do dia e métricas financeiras com precisão milimétrica.
          </p>
        </div>

        {/* Hero Footer Actions & Summary */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#979CA8]">Hoje na Agenda</span>
              <p className="text-lg font-extrabold text-white font-mono">{todayAppointments.length} Agendamentos</p>
            </div>
            <div className="hidden sm:block w-px h-8 bg-[#252830]" />
            <div className="hidden sm:block">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#979CA8]">Boxes em Uso</span>
              <p className="text-lg font-extrabold text-[#36C98F] font-mono">{vehiclesInShop.length} de 15 Veículos</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsNewAppointmentModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#356DFF] to-[#1D4ED8] hover:from-[#5B8CFF] hover:to-[#356DFF] text-white text-xs font-bold shadow-glow-blue transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Criar Agendamento</span>
            </button>
            <button
              onClick={() => setCurrentView('agenda')}
              className="px-4 py-2.5 rounded-xl bg-[#1D1F24] border border-[#252830] hover:border-[#356DFF] text-xs font-bold text-white transition-all"
            >
              Ver Agenda
            </button>
          </div>
        </div>
      </div>

      {/* 2. KPI INDICATORS GRID (6 CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* KPI 1: Agendamentos de Hoje */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">Agendamentos</span>
            <div className="p-2 rounded-xl bg-[#356DFF]/10 text-[#5B8CFF]">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-white font-mono">{todayAppointments.length}</span>
            <span className="text-xs text-[#979CA8] block">para o dia de hoje</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#36C98F]">
            <TrendingUp className="w-3 h-3" /> +12% vs ontem
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#356DFF] h-full rounded-full" style={{ width: '75%' }} />
          </div>
        </div>

        {/* KPI 2: Veículos em Atendimento */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">Na Oficina</span>
            <div className="p-2 rounded-xl bg-[#36C98F]/10 text-[#36C98F]">
              <Car className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-white font-mono">14</span>
            <span className="text-xs text-[#979CA8] block">veículos nos boxes</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#36C98F]">
            88% Ocupação Ativa
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#36C98F] h-full rounded-full" style={{ width: '88%' }} />
          </div>
        </div>

        {/* KPI 3: Serviços Concluídos */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">Concluídos</span>
            <div className="p-2 rounded-xl bg-[#5B8CFF]/10 text-[#5B8CFF]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-white font-mono">32</span>
            <span className="text-xs text-[#979CA8] block">serviços esta semana</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#36C98F]">
            Meta semanal batida!
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#5B8CFF] h-full rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        {/* KPI 4: Receita do Mês */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">Receita Mês</span>
            <div className="p-2 rounded-xl bg-[#36C98F]/10 text-[#36C98F]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-xl font-extrabold text-white font-mono">R$ 148,9K</span>
            <span className="text-xs text-[#979CA8] block">Faturamento Julho</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#36C98F]">
            <TrendingUp className="w-3 h-3" /> +18.4% MoM
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#36C98F] h-full rounded-full" style={{ width: '85%' }} />
          </div>
        </div>

        {/* KPI 5: Ordens Atrasadas */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">OS em Atenção</span>
            <div className="p-2 rounded-xl bg-[#F06464]/10 text-[#F06464]">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#F06464] font-mono">02</span>
            <span className="text-xs text-[#979CA8] block">aguardando peça/cura</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#F0B84B]">
            Ação necessária
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#F06464] h-full rounded-full" style={{ width: '30%' }} />
          </div>
        </div>

        {/* KPI 6: Taxa de Ocupação da Oficina */}
        <div className="p-4 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-3 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#979CA8] uppercase tracking-wider">Taxa Ocupação</span>
            <div className="p-2 rounded-xl bg-[#356DFF]/10 text-[#356DFF]">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-white font-mono">92%</span>
            <span className="text-xs text-[#979CA8] block">Capacidade operacional</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-bold text-[#5B8CFF]">
            13 de 14 boxes ocupados
          </div>
          <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#356DFF] h-full rounded-full" style={{ width: '92%' }} />
          </div>
        </div>
      </div>

      {/* 3. MIDDLE SECTION: AGENDA TIMELINE & VEÍCULOS ATIVOS NA OFICINA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agenda do Dia Timeline (1 Coluna) */}
        <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#356DFF]" />
              <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Timeline de Hoje</h3>
            </div>
            <button
              onClick={() => setCurrentView('agenda')}
              className="text-xs text-[#5B8CFF] hover:underline flex items-center gap-1 font-semibold"
            >
              Agenda Completa <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#252830]">
            {todayAppointments.map((ap) => (
              <div key={ap.id} className="relative pl-7 group">
                <span className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#356DFF] ring-4 ring-[#1D1F24]" />
                <div className="p-3 rounded-xl bg-[#181A1E] border border-[#252830] group-hover:border-[#356DFF]/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#5B8CFF]">{ap.time}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#356DFF]/10 text-[#356DFF] border border-[#356DFF]/20">
                      {ap.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-1">{ap.vehicleModel}</h4>
                  <p className="text-[11px] text-[#979CA8]">{ap.clientName} • {ap.serviceNames.join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Veículos Atualmente na Oficina (2 Colunas) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-[#36C98F]" />
              <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Veículos nos Boxes</h3>
            </div>
            <button
              onClick={() => setCurrentView('veiculos')}
              className="text-xs text-[#5B8CFF] hover:underline flex items-center gap-1 font-semibold"
            >
              Garagem Completa <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vehiclesInShop.map((v) => (
              <div
                key={v.id}
                onClick={() => {
                  setSelectedVehicle(v);
                  setCurrentView('veiculos');
                }}
                className="p-4 rounded-xl bg-[#181A1E] border border-[#252830] hover:border-[#356DFF] transition-all cursor-pointer flex gap-3 glow-card-hover"
              >
                <img
                  src={v.photoUrl}
                  alt={v.model}
                  className="w-20 h-20 rounded-lg object-cover border border-[#252830]"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-white truncate">{v.make} {v.model}</h4>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#111214] text-white border border-[#252830]">
                        {v.licensePlate}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#979CA8] truncate mt-0.5">Proprietário: {v.ownerName}</p>
                  </div>

                  <div className="space-y-1 mt-2">
                    <div className="flex justify-between text-[10px] font-semibold text-[#979CA8]">
                      <span>{v.status}</span>
                      <span className="text-[#5B8CFF]">Check-in {v.checkInDate?.split(' ')[1]}</span>
                    </div>
                    <div className="w-full bg-[#111214] h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#356DFF] to-[#00E5FF] h-full rounded-full" 
                        style={{ width: v.status === 'Na Oficina' ? '70%' : '40%' }} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. CHARTS & FINANCIAL OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Monthly Chart (2 Colunas) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Evolução de Receita Mensal</h3>
              <p className="text-xs text-[#979CA8]">Faturamento acumulado em R$ no ano de 2026</p>
            </div>
            <span className="text-xs font-mono font-bold text-[#36C98F] px-3 py-1 rounded-xl bg-[#36C98F]/10 border border-[#36C98F]/20">
              +18.4% este mês
            </span>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#356DFF" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#356DFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#636A79" tick={{ fontSize: 11 }} />
                <YAxis stroke="#636A79" tick={{ fontSize: 11 }} tickFormatter={(val) => `R$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#181A1E', borderColor: '#252830', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Receita']}
                />
                <Area type="monotone" dataKey="receita" stroke="#356DFF" strokeWidth={3} fillOpacity={1} fill="url(#colorReceita)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Serviços Mais Solicitados (1 Coluna) */}
        <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Serviços Top</h3>
            <span className="text-xs text-[#979CA8]">Por procura</span>
          </div>

          <div className="space-y-3">
            {services.slice(0, 4).map((s, idx) => (
              <div key={s.id} className="p-3 rounded-xl bg-[#181A1E] border border-[#252830] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-[#356DFF]/10 text-[#356DFF] font-bold text-xs flex items-center justify-center font-mono">
                    #{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">{s.name}</h4>
                    <p className="text-[10px] text-[#979CA8]">{s.category} • {s.durationMinutes} min</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#36C98F]">
                  R$ {s.basePrice.toLocaleString('pt-BR')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. ULTIMAS ORDENS DE SERVIÇO */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-[#5B8CFF]" />
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Últimas Ordens de Serviço</h3>
          </div>
          <button
            onClick={() => setCurrentView('os')}
            className="text-xs text-[#5B8CFF] hover:underline flex items-center gap-1 font-semibold"
          >
            Ver Todas as OS <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#252830] text-[10px] uppercase font-bold text-[#979CA8]">
                <th className="py-3 px-4">OS Número</th>
                <th className="py-3 px-4">Veículo & Placa</th>
                <th className="py-3 px-4">Cliente</th>
                <th className="py-3 px-4">Responsável</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Valor Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252830] text-xs">
              {activeOS.map((os) => (
                <tr 
                  key={os.id} 
                  onClick={() => {
                    setSelectedWorkOrder(os);
                    setCurrentView('os');
                  }}
                  className="hover:bg-[#181A1E] cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 font-mono font-bold text-white">{os.orderNumber}</td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-white">{os.vehicleModel}</p>
                    <p className="text-[10px] font-mono text-[#979CA8]">{os.vehiclePlate}</p>
                  </td>
                  <td className="py-3 px-4 text-[#979CA8]">{os.clientName}</td>
                  <td className="py-3 px-4 text-[#979CA8]">{os.technicianName}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      os.status === 'Em Execução' ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/30' : 'bg-[#F0B84B]/20 text-[#F0B84B] border border-[#F0B84B]/30'
                    }`}>
                      {os.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-[#36C98F]">
                    R$ {os.finalAmount.toLocaleString('pt-BR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
