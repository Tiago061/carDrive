import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Car, 
  CheckCircle2, 
  Clock, 
  Camera, 
  FileText, 
  CreditCard, 
  Download, 
  MessageCircle, 
  Sparkles,
  ArrowRight,
  Check,
  Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ClientPortalView: React.FC = () => {
  const { workOrders, approveWorkOrderClient, showToast, setCurrentView } = useApp();

  const activeOS = workOrders[0]; // Porsche 911 GT3 RS
  const [isCopiedPIX, setIsCopiedPIX] = useState(false);

  const handleCopyPIX = () => {
    setIsCopiedPIX(true);
    showToast('Chave PIX Copiada!', 'Cole no app do seu banco para pagamento seguro.');
    setTimeout(() => setIsCopiedPIX(false), 3000);
  };

  if (!activeOS) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Portal Top Banner Header */}
      <div className="relative rounded-3xl overflow-hidden bg-[#181A1E] border border-[#356DFF]/40 shadow-glow-blue p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#356DFF] to-[#1D4ED8] flex items-center justify-center shadow-glow-blue">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[#5B8CFF] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#356DFF]" /> Portal de Acompanhamento ao Vivo
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                Max Garage Studio & Performance
              </h2>
            </div>
          </div>

          <button
            onClick={() => setCurrentView('dashboard')}
            className="px-4 py-2 rounded-xl bg-[#111214] border border-[#252830] hover:border-[#356DFF] text-xs font-bold text-[#979CA8] hover:text-white transition-all"
          >
            Voltar para Modo Oficina
          </button>
        </div>
      </div>

      {/* Vehicle Live Status Hero */}
      <div className="rounded-3xl bg-[#1D1F24] border border-[#252830] p-6 space-y-6 glow-card-hover">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252830] pb-4">
          <div className="flex items-center gap-4">
            <img
              src={activeOS.beforePhotos[0]}
              alt={activeOS.vehicleModel}
              className="w-16 h-16 rounded-2xl object-cover border border-[#356DFF]"
            />
            <div>
              <span className="text-[10px] font-mono font-bold bg-[#356DFF] text-white px-2 py-0.5 rounded">
                {activeOS.vehiclePlate}
              </span>
              <h3 className="text-lg font-bold text-white font-heading mt-0.5">{activeOS.vehicleModel}</h3>
              <p className="text-xs text-[#979CA8]">Proprietário: <strong className="text-white">{activeOS.clientName}</strong></p>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Status em Tempo Real</span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#36C98F]/20 text-[#36C98F] border border-[#36C98F]/40">
              {activeOS.status} ({activeOS.progressPercent}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-white">Estágio Atual: Aplicação de Vitrificação Cerâmica 9H</span>
            <span className="text-[#5B8CFF] font-mono">{activeOS.progressPercent}% Concluído</span>
          </div>
          <div className="w-full bg-[#111214] h-3 rounded-full overflow-hidden p-0.5 border border-[#252830]">
            <div 
              className="bg-gradient-to-r from-[#356DFF] via-[#5B8CFF] to-[#00E5FF] h-full rounded-full transition-all duration-500 shadow-glow-blue-sm" 
              style={{ width: `${activeOS.progressPercent}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Live Timeline & Photo Updates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Timeline */}
        <div className="p-6 rounded-3xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#356DFF]" /> Linha do Tempo da Oficina
          </h3>

          <div className="space-y-4 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#252830]">
            {[
              { title: 'Entrada & Check-in Vistoria', time: '08:30', done: true, desc: '42 itens verificados na matriz.' },
              { title: 'Lavagem Técnica de Chassis', time: '09:15', done: true, desc: 'Descontaminação ferrosa efetuada.' },
              { title: 'Aplicação de Vitrificação Cerâmica', time: '10:45', done: true, active: true, desc: 'Camada de quartzo 9H em processo.' },
              { title: 'Estufa de Secagem Térmica', time: 'Previsto 14:00', done: false, desc: 'Cura infravermelha a 60°C.' },
              { title: 'Liberação & Retirada', time: 'Previsto 18:00', done: false, desc: 'Veículo pronto para entrega.' },
            ].map((ev, idx) => (
              <div key={idx} className="relative pl-7">
                <span className={`absolute left-1 top-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                  ev.done ? 'bg-[#36C98F] text-white' : ev.active ? 'bg-[#356DFF] text-white animate-pulse' : 'bg-[#252830] text-[#979CA8]'
                }`}>
                  {ev.done ? '✓' : idx + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white">{ev.title}</h4>
                    <span className="text-[10px] font-mono text-[#5B8CFF]">{ev.time}</span>
                  </div>
                  <p className="text-[11px] text-[#979CA8]">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Photos */}
        <div className="p-6 rounded-3xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Camera className="w-4 h-4 text-[#5B8CFF]" /> Fotos do Seu Veículo na Oficina
          </h3>

          <div className="space-y-3">
            <div className="relative rounded-2xl overflow-hidden h-40 border border-[#252830]">
              <img src="/assets/detail_ceramic.png" alt="Processo" className="w-full h-full object-cover" />
              <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] text-white font-semibold">
                Inspeção com luz ultravioleta no verniz
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden h-40 border border-[#252830]">
              <img src="/assets/hero_porsche.png" alt="Acabamento" className="w-full h-full object-cover" />
              <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-[10px] text-white font-semibold">
                Vitrificação concluída no capô
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Budget & Payment Section */}
      <div className="p-6 rounded-3xl bg-[#1D1F24] border border-[#252830] space-y-6">
        <div className="flex items-center justify-between border-b border-[#252830] pb-4">
          <div>
            <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Orçamento & Pagamento</h3>
            <p className="text-xs text-[#979CA8]">Aprove o orçamento ou realize o pagamento via PIX instantâneo</p>
          </div>

          {activeOS.clientApproved ? (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#36C98F]/20 text-[#36C98F] border border-[#36C98F]/40 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" /> Orçamento Aprovado pelo Cliente
            </span>
          ) : (
            <button
              onClick={() => approveWorkOrderClient(activeOS.id)}
              className="px-5 py-2.5 rounded-xl bg-[#36C98F] hover:bg-[#2fb37e] text-white text-xs font-bold shadow-2xl flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Aprovar Orçamento Agora</span>
            </button>
          )}
        </div>

        <div className="space-y-2 text-xs">
          {activeOS.items.map(item => (
            <div key={item.id} className="p-3 rounded-xl bg-[#181A1E] border border-[#252830] flex items-center justify-between">
              <div>
                <p className="font-bold text-white">{item.name}</p>
                <span className="text-[10px] text-[#979CA8]">{item.category}</span>
              </div>
              <span className="font-mono font-bold text-[#36C98F]">R$ {item.totalPrice.toLocaleString('pt-BR')}</span>
            </div>
          ))}

          <div className="pt-3 border-t border-[#252830] flex justify-between text-base font-extrabold">
            <span className="text-white">Valor Total:</span>
            <span className="font-mono text-[#36C98F]">R$ {activeOS.finalAmount.toLocaleString('pt-BR')}</span>
          </div>
        </div>

        {/* PIX Payment Copia e Cola */}
        <div className="p-4 rounded-2xl bg-[#181A1E] border border-[#356DFF]/30 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#356DFF]" /> Pagamento via PIX Instantâneo
            </span>
            <p className="text-[11px] text-[#979CA8]">Chave CNPJ: 48.912.083/0001-92 (Max Garage Studio Ltda)</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPIX}
              className="px-4 py-2 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue-sm"
            >
              {isCopiedPIX ? '✓ Chave Copiada!' : 'Copiar Chave PIX'}
            </button>
            <button className="px-4 py-2 rounded-xl bg-[#252830] hover:bg-[#323744] text-white text-xs font-bold flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Baixar Comprovante
            </button>
          </div>
        </div>

        {/* Contact Reception */}
        <div className="pt-2 flex items-center justify-between text-xs border-t border-[#252830]">
          <span className="text-[#979CA8]">Dúvidas sobre o serviço do seu veículo?</span>
          <a
            href="https://wa.me/5511991234567"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-[#36C98F] font-bold hover:underline"
          >
            <MessageCircle className="w-4 h-4" /> Falar com Recepção via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
