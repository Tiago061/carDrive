import React, { useState } from 'react';
import { 
  Wrench, 
  Plus, 
  Search, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  X,
  Sparkles,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ServicesView: React.FC = () => {
  const { services, addService } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<string>('todas');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // Form State
  const [name, setName] = useState<string>('');
  const [category, setCategory] = useState<'Detalhamento' | 'Pintura' | 'Mecânica' | 'Estética' | 'Proteção PPF'>('Detalhamento');
  const [description, setDescription] = useState<string>('');
  const [durationMinutes, setDurationMinutes] = useState<number>(120);
  const [basePrice, setBasePrice] = useState<number>(1500);

  const filteredServices = services.filter(s => 
    categoryFilter === 'todas' || s.category === categoryFilter
  );

  const handleSave = () => {
    if (!name) return;
    addService({
      name,
      category,
      description,
      durationMinutes,
      basePrice,
      technicians: ['Lucas Silveira', 'Marcos Vinicius'],
      imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600',
      active: true
    });
    setIsAddModalOpen(false);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white font-heading">Catálogo de Serviços Automotivos</h2>
            <p className="text-xs text-[#979CA8]">Defina preços bases, tempos estimados e especialidades da equipe</p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Serviço</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto text-xs pt-2 border-t border-[#252830]">
          <span className="text-[#979CA8] text-[10px] font-bold uppercase">Categoria:</span>
          {['todas', 'Detalhamento', 'Pintura', 'Proteção PPF', 'Mecânica', 'Estética'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all ${
                categoryFilter === cat
                  ? 'bg-[#356DFF]/20 text-[#5B8CFF] border border-[#356DFF]/40'
                  : 'bg-[#111214] text-[#979CA8] border border-[#252830]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map(s => (
          <div key={s.id} className="rounded-2xl bg-[#1D1F24] border border-[#252830] overflow-hidden glow-card-hover flex flex-col justify-between">
            <div>
              <div className="relative h-40 overflow-hidden">
                <img src={s.imageUrl} alt={s.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D1F24] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase bg-[#356DFF] text-white shadow-glow-blue-sm">
                  {s.category}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="text-sm font-bold text-white font-heading">{s.name}</h3>
                <p className="text-xs text-[#979CA8] leading-relaxed">{s.description}</p>
              </div>
            </div>

            <div className="p-4 border-t border-[#252830] bg-[#181A1E]/50 flex items-center justify-between text-xs">
              <span className="text-[#979CA8] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#5B8CFF]" /> {s.durationMinutes} min
              </span>
              <span className="font-mono font-bold text-[#36C98F] text-sm">
                R$ {s.basePrice.toLocaleString('pt-BR')}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ADD SERVICE MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#181A1E] border border-[#252830] w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl glass-modal">
            <div className="flex items-center justify-between border-b border-[#252830] pb-3">
              <h3 className="text-sm font-bold text-white font-heading">Adicionar Novo Serviço</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#979CA8] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[#979CA8] block mb-1">Nome do Serviço *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Restauração de Faróis Laser"
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none focus:border-[#356DFF]"
                />
              </div>

              <div>
                <label className="text-[#979CA8] block mb-1">Categoria</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                >
                  {['Detalhamento', 'Pintura', 'Mecânica', 'Estética', 'Proteção PPF'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[#979CA8] block mb-1">Duração (minutos)</label>
                  <input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[#979CA8] block mb-1">Preço Inicial (R$)</label>
                  <input
                    type="number"
                    value={basePrice}
                    onChange={(e) => setBasePrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[#979CA8] block mb-1">Descrição</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalhes do procedimento..."
                  className="w-full p-2.5 bg-[#111214] border border-[#252830] rounded-xl text-white outline-none"
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              className="w-full py-2.5 rounded-xl bg-[#356DFF] hover:bg-[#5B8CFF] text-white text-xs font-bold shadow-glow-blue"
            >
              Salvar Serviço
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
