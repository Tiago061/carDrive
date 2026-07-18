import React from 'react';
import { BarChart3, TrendingUp, DollarSign, Clock, Users, ShieldCheck, Download } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const productivityData = [
  { tech: 'Lucas Silveira', servicos: 18, receita: 48500 },
  { tech: 'Marcos Vinicius', servicos: 14, receita: 32400 },
  { tech: 'Gabriel Costa', servicos: 22, receita: 41200 },
  { tech: 'André Souza', servicos: 12, receita: 16800 },
];

export const ReportsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Relatórios Operacionais & BI</h2>
            <p className="text-xs text-[#979CA8]">Indicadores de produtividade da equipe, ticket médio e tempo de permanência</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181A1E] border border-[#252830] hover:border-[#356DFF] text-white text-xs font-bold transition-all">
            <Download className="w-4 h-4 text-[#356DFF]" /> Exportar Relatório PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
          <span className="text-xs text-[#979CA8] font-bold uppercase">Ticket Médio por OS</span>
          <p className="text-2xl font-extrabold font-mono text-[#36C98F]">R$ 3.480,00</p>
          <span className="text-[11px] text-[#36C98F]">+14% vs mês anterior</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
          <span className="text-xs text-[#979CA8] font-bold uppercase">Tempo Médio de Permanência</span>
          <p className="text-2xl font-extrabold font-mono text-[#5B8CFF]">4.2 Horas</p>
          <span className="text-[11px] text-[#5B8CFF]">Otimização de 18 min</span>
        </div>
        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
          <span className="text-xs text-[#979CA8] font-bold uppercase">NPS / Satisfação Cliente</span>
          <p className="text-2xl font-extrabold font-mono text-[#F0B84B]">98.6%</p>
          <span className="text-[11px] text-[#36C98F]">Excelente (4.9/5 estrelas)</span>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Produtividade por Técnico</h3>
        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productivityData}>
              <XAxis dataKey="tech" stroke="#636A79" tick={{ fontSize: 11 }} />
              <YAxis stroke="#636A79" tick={{ fontSize: 11 }} tickFormatter={(val) => `R$${val/1000}k`} />
              <Tooltip contentStyle={{ backgroundColor: '#181A1E', borderColor: '#252830', borderRadius: '12px', color: '#fff' }} />
              <Bar dataKey="receita" fill="#356DFF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
