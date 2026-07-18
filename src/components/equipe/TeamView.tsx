import React from 'react';
import { UserCheck, Star, Award, CheckCircle2, Phone, Mail } from 'lucide-react';
import { mockTeamMembers } from '../../mock/mockData';

export const TeamView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="p-6 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-2">
        <h2 className="text-xl font-bold text-white font-heading">Equipe de Especialistas & Detailers</h2>
        <p className="text-xs text-[#979CA8]">Técnicos certificados, engenheiros mecânicos e especialistas em PPF</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockTeamMembers.map(member => (
          <div key={member.id} className="p-5 rounded-2xl bg-[#1D1F24] border border-[#252830] space-y-4 glow-card-hover flex flex-col justify-between">
            <div className="space-y-3">
              <div className="relative">
                <img src={member.avatarUrl} alt={member.name} className="w-full h-48 rounded-xl object-cover border border-[#252830]" />
                <span className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  member.status === 'Em Serviço' ? 'bg-[#356DFF] text-white' : 'bg-[#36C98F] text-white'
                }`}>
                  {member.status}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white font-heading">{member.name}</h3>
                <p className="text-xs text-[#5B8CFF] font-semibold">{member.role}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-[#F0B84B]">
                  <Star className="w-3.5 h-3.5 fill-[#F0B84B]" />
                  <span className="font-bold">{member.rating}</span>
                  <span className="text-[#979CA8]">({member.completedServicesCount} serviços concluídos)</span>
                </div>
              </div>

              <div className="space-y-1 pt-2 border-t border-[#252830]">
                <span className="text-[10px] text-[#979CA8] uppercase font-bold block">Especialidades:</span>
                <div className="flex flex-wrap gap-1">
                  {member.specialties.map(s => (
                    <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-[#181A1E] text-white border border-[#252830]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
