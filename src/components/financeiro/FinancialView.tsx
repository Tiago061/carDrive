import React from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  Calendar,
  FileSpreadsheet
} from 'lucide-react';
import { mockTransactions } from '../../mock/mockData';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export const FinancialView: React.FC = () => {
  const totalIncome = mockTransactions.filter(t => t.type === 'receita').reduce((a, b) => a + b.amount, 0);
  const totalExpense = mockTransactions.filter(t => t.type === 'despesa').reduce((a, b) => a + b.amount, 0);
  const netBalance = totalIncome - totalExpense;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Gestão Financeira & Fluxo de Caixa</h2>
            <p className="text-xs text-[#979CA8]">Faturamento, orçamentos, contas a pagar e métodos de recebimento</p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#979CA8] uppercase">Receitas Totais</span>
            <ArrowUpRight className="w-4 h-4 text-[#36C98F]" />
          </div>
          <p className="text-2xl font-extrabold font-mono text-[#36C98F]">R$ {totalIncome.toLocaleString('pt-BR')}</p>
          <span className="text-[11px] text-[#979CA8]">Entradas de OS e agendamentos</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#979CA8] uppercase">Despesas Operacionais</span>
            <ArrowDownLeft className="w-4 h-4 text-[#F06464]" />
          </div>
          <p className="text-2xl font-extrabold font-mono text-[#F06464]">R$ {totalExpense.toLocaleString('pt-BR')}</p>
          <span className="text-[11px] text-[#979CA8]">Insumos, películas e peças</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2 glow-card-hover">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#979CA8] uppercase">Resultado Líquido</span>
            <DollarSign className="w-4 h-4 text-[#356DFF]" />
          </div>
          <p className="text-2xl font-extrabold font-mono text-[#5B8CFF]">R$ {netBalance.toLocaleString('pt-BR')}</p>
          <span className="text-[11px] text-[#36C98F]">Margem de lucro de 64%</span>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <h3 className="text-sm font-bold text-white font-heading uppercase tracking-wider">Últimas Transações Financeiras</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#252830] text-[10px] uppercase font-bold text-[#979CA8]">
                <th className="py-3 px-4">Descrição</th>
                <th className="py-3 px-4">Categoria</th>
                <th className="py-3 px-4">Data</th>
                <th className="py-3 px-4">Forma de Pagamento</th>
                <th className="py-3 px-4 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252830] text-xs">
              {mockTransactions.map(t => (
                <tr key={t.id} className="hover:bg-[#181A1E] transition-colors">
                  <td className="py-3 px-4 font-bold text-white">{t.description}</td>
                  <td className="py-3 px-4 text-[#979CA8]">{t.category}</td>
                  <td className="py-3 px-4 text-[#979CA8]">{t.date}</td>
                  <td className="py-3 px-4 text-white font-medium">{t.paymentMethod}</td>
                  <td className={`py-3 px-4 text-right font-mono font-bold ${
                    t.type === 'receita' ? 'text-[#36C98F]' : 'text-[#F06464]'
                  }`}>
                    {t.type === 'receita' ? '+' : '-'} R$ {t.amount.toLocaleString('pt-BR')}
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
