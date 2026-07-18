import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { ToastContainer } from './components/layout/ToastContainer';
import { DashboardView } from './components/dashboard/DashboardView';
import { AgendaView } from './components/agenda/AgendaView';
import { VehiclesView } from './components/veiculos/VehiclesView';
import { ClientsView } from './components/clientes/ClientsView';
import { WorkOrdersView } from './components/os/WorkOrdersView';
import { ServicesView } from './components/servicos/ServicesView';
import { FinancialView } from './components/financeiro/FinancialView';
import { ReportsView } from './components/relatorios/ReportsView';
import { TeamView } from './components/equipe/TeamView';
import { SettingsView } from './components/configuracoes/SettingsView';
import { ClientPortalView } from './components/portal/ClientPortalView';
import { NewAppointmentModal } from './components/agenda/NewAppointmentModal';

const MainContent: React.FC = () => {
  const { currentView } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#111214] text-[#F5F7FA] flex font-sans">
      {/* Sidebar */}
      <Sidebar 
        isMobileOpen={isMobileMenuOpen} 
        setIsMobileOpen={setIsMobileMenuOpen} 
      />

      {/* Main Container */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        <Topbar onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {currentView === 'dashboard' && <DashboardView />}
          {currentView === 'agenda' && <AgendaView />}
          {currentView === 'veiculos' && <VehiclesView />}
          {currentView === 'clientes' && <ClientsView />}
          {currentView === 'os' && <WorkOrdersView />}
          {currentView === 'servicos' && <ServicesView />}
          {currentView === 'financeiro' && <FinancialView />}
          {currentView === 'relatorios' && <ReportsView />}
          {currentView === 'equipe' && <TeamView />}
          {currentView === 'configuracoes' && <SettingsView />}
          {currentView === 'portal_cliente' && <ClientPortalView />}
        </main>
      </div>

      {/* Modals & Toasts */}
      <NewAppointmentModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
