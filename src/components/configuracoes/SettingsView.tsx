import React from 'react';
import { Settings, Building2, Bell, Shield, Key, Sliders, Save } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="max-w-3xl space-y-6 pb-12">
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
        <h2 className="text-xl font-bold text-white font-heading">Configurações do Sistema</h2>
        <p className="text-xs text-[#979CA8]">Parâmetros operacionais da oficina, dados da matriz e integrações API</p>
      </div>

      <div className="space-y-4 text-xs">
        <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider border-b border-[#252830] pb-2">
            Dados da Oficina Matriz
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[#979CA8] block mb-1 font-semibold">Razão Social</label>
              <input type="text" defaultValue="Max Garage Studio & Performance Ltda" className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none" />
            </div>
            <div>
              <label className="text-[#979CA8] block mb-1 font-semibold">CNPJ</label>
              <input type="text" defaultValue="48.912.083/0001-92" className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none" />
            </div>
            <div>
              <label className="text-[#979CA8] block mb-1 font-semibold">Endereço Principal</label>
              <input type="text" defaultValue="Av. das Nações Unidas, 14200 - Jardins, SP" className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none" />
            </div>
            <div>
              <label className="text-[#979CA8] block mb-1 font-semibold">WhatsApp Oficial</label>
              <input type="text" defaultValue="(11) 99123-4567" className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none" />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
          <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider border-b border-[#252830] pb-2">
            Parâmetros de Atendimento
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#181A1E] border border-[#252830]">
              <div>
                <p className="font-bold text-white">Notificações por WhatsApp</p>
                <p className="text-[10px] text-[#979CA8]">Enviar updates automáticos de status para o cliente</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#356DFF]" />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-[#181A1E] border border-[#252830]">
              <div>
                <p className="font-bold text-white">Aprovação Digital de Orçamento</p>
                <p className="text-[10px] text-[#979CA8]">Permitir que o cliente aprove a OS diretamente pelo link do portal</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#356DFF]" />
            </div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue">
          <Save className="w-4 h-4" /> Salvar Alterações
        </button>
      </div>
    </div>
  );
};
