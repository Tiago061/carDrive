import React, { createContext, useContext, useState } from 'react';
import { 
  NavView, 
  Vehicle, 
  Client, 
  Appointment, 
  WorkOrder, 
  ServiceCatalogItem, 
  TeamMember, 
  OperationalAlert,
  AppointmentStatus,
  WorkOrderStatus,
  VehicleStatus
} from '../types';
import { 
  mockUnits, 
  mockVehicles, 
  mockClients, 
  mockAppointments, 
  mockWorkOrders, 
  mockServices, 
  mockTeamMembers, 
  mockAlerts 
} from '../mock/mockData';

interface Toast {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'info' | 'warning' | 'danger';
}

interface AppContextType {
  currentView: NavView;
  setCurrentView: (view: NavView) => void;
  selectedUnitId: string;
  setSelectedUnitId: (unitId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Data State
  vehicles: Vehicle[];
  clients: Client[];
  appointments: Appointment[];
  workOrders: WorkOrder[];
  services: ServiceCatalogItem[];
  teamMembers: TeamMember[];
  alerts: OperationalAlert[];

  // Modals & Drawers State
  isNewAppointmentModalOpen: boolean;
  setIsNewAppointmentModalOpen: (open: boolean) => void;
  isNewServiceModalOpen: boolean;
  setIsNewServiceModalOpen: (open: boolean) => void;

  selectedAppointment: Appointment | null;
  setSelectedAppointment: (ap: Appointment | null) => void;
  selectedVehicle: Vehicle | null;
  setSelectedVehicle: (v: Vehicle | null) => void;
  selectedWorkOrder: WorkOrder | null;
  setSelectedWorkOrder: (wo: WorkOrder | null) => void;
  selectedClient: Client | null;
  setSelectedClient: (c: Client | null) => void;

  // Actions
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  addWorkOrder: (workOrder: Omit<WorkOrder, 'id' | 'orderNumber'>) => void;
  updateWorkOrderStatus: (id: string, status: WorkOrderStatus) => void;
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  addClient: (client: Omit<Client, 'id'>) => void;
  addService: (service: Omit<ServiceCatalogItem, 'id'>) => void;
  approveWorkOrderClient: (id: string) => void;

  // Notification Toast
  toasts: Toast[];
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'warning' | 'danger') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<NavView>('dashboard');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('u1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  const [services, setServices] = useState<ServiceCatalogItem[]>(mockServices);
  const [teamMembers] = useState<TeamMember[]>(mockTeamMembers);
  const [alerts, setAlerts] = useState<OperationalAlert[]>(mockAlerts);

  const [isNewAppointmentModalOpen, setIsNewAppointmentModalOpen] = useState<boolean>(false);
  const [isNewServiceModalOpen, setIsNewServiceModalOpen] = useState<boolean>(false);

  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<WorkOrder | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (title: string, description?: string, type: 'success' | 'info' | 'warning' | 'danger' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addAppointment = (data: Omit<Appointment, 'id'>) => {
    const newId = `ap_${Date.now()}`;
    const newAppointment: Appointment = { ...data, id: newId };
    setAppointments((prev) => [newAppointment, ...prev]);
    showToast('Agendamento criado!', `Agendamento para ${data.clientName} registrado com sucesso.`);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((ap) => (ap.id === id ? { ...ap, status } : ap))
    );
    if (selectedAppointment && selectedAppointment.id === id) {
      setSelectedAppointment({ ...selectedAppointment, status });
    }
    showToast('Status atualizado', `Agendamento alterado para: ${status}`, 'info');
  };

  const addWorkOrder = (data: Omit<WorkOrder, 'id' | 'orderNumber'>) => {
    const osNum = `OS-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newWO: WorkOrder = {
      ...data,
      id: `wo_${Date.now()}`,
      orderNumber: osNum
    };
    setWorkOrders((prev) => [newWO, ...prev]);
    showToast('Ordem de Serviço criada!', `${osNum} cadastrada com sucesso.`);
  };

  const updateWorkOrderStatus = (id: string, status: WorkOrderStatus) => {
    setWorkOrders((prev) =>
      prev.map((wo) => (wo.id === id ? { ...wo, status } : wo))
    );
    if (selectedWorkOrder && selectedWorkOrder.id === id) {
      setSelectedWorkOrder({ ...selectedWorkOrder, status });
    }
    showToast('OS Atualizada', `Ordem de Serviço alterada para: ${status}`);
  };

  const addVehicle = (data: Omit<Vehicle, 'id'>) => {
    const newV: Vehicle = { ...data, id: `v_${Date.now()}` };
    setVehicles((prev) => [newV, ...prev]);
    showToast('Veículo Cadastrado', `${data.make} ${data.model} adicionado à garagem.`, 'success');
  };

  const addClient = (data: Omit<Client, 'id'>) => {
    const newC: Client = { ...data, id: `c_${Date.now()}` };
    setClients((prev) => [newC, ...prev]);
    showToast('Cliente Cadastrado', `${data.name} cadastrado com sucesso.`);
  };

  const addService = (data: Omit<ServiceCatalogItem, 'id'>) => {
    const newS: ServiceCatalogItem = { ...data, id: `s_${Date.now()}` };
    setServices((prev) => [newS, ...prev]);
    showToast('Serviço Adicionado', `${data.name} incluído no catálogo.`);
  };

  const approveWorkOrderClient = (id: string) => {
    setWorkOrders((prev) =>
      prev.map((wo) =>
        wo.id === id
          ? { ...wo, clientApproved: true, status: 'Aprovada' as WorkOrderStatus }
          : wo
      )
    );
    if (selectedWorkOrder && selectedWorkOrder.id === id) {
      setSelectedWorkOrder({ ...selectedWorkOrder, clientApproved: true, status: 'Aprovada' });
    }
    showToast('Orçamento Aprovado!', 'O proprietário aprovou a Ordem de Serviço com sucesso!', 'success');
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedUnitId,
        setSelectedUnitId,
        searchQuery,
        setSearchQuery,
        vehicles,
        clients,
        appointments,
        workOrders,
        services,
        teamMembers,
        alerts,
        isNewAppointmentModalOpen,
        setIsNewAppointmentModalOpen,
        isNewServiceModalOpen,
        setIsNewServiceModalOpen,
        selectedAppointment,
        setSelectedAppointment,
        selectedVehicle,
        setSelectedVehicle,
        selectedWorkOrder,
        setSelectedWorkOrder,
        selectedClient,
        setSelectedClient,
        addAppointment,
        updateAppointmentStatus,
        addWorkOrder,
        updateWorkOrderStatus,
        addVehicle,
        addClient,
        addService,
        approveWorkOrderClient,
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser usado dentro de um AppProvider');
  }
  return context;
};
