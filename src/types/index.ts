export type NavView = 
  | 'dashboard' 
  | 'agenda' 
  | 'veiculos' 
  | 'clientes' 
  | 'os' 
  | 'servicos' 
  | 'financeiro' 
  | 'relatorios' 
  | 'equipe' 
  | 'configuracoes'
  | 'portal_cliente';

export type VehicleStatus = 'Na Oficina' | 'Aguardando Peça' | 'Agendado' | 'Pronto para Entrega' | 'Entregue';

export interface TimelineEvent {
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  active?: boolean;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  licensePlate: string;
  vin?: string;
  km: number;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  photoUrl: string;
  status: VehicleStatus;
  lastService: string;
  recommendedService: string;
  checkInDate?: string;
  timeline: TimelineEvent[];
}

export interface Client {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  totalSpent: number;
  totalVisits: number;
  vehiclesCount: number;
  lastVisit: string;
  nextAppointment?: string;
  notes: string;
}

export type AppointmentStatus = 
  | 'Pendente' 
  | 'Confirmado' 
  | 'Cliente Chegou' 
  | 'Em Atendimento' 
  | 'Finalizado' 
  | 'Cancelado' 
  | 'Não Compareceu';

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  vehicleId: string;
  vehicleModel: string;
  vehiclePlate: string;
  serviceNames: string[];
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  durationMinutes: number;
  technicianName: string;
  observations?: string;
  estimatedValue: number;
  status: AppointmentStatus;
  unitId: string;
}

export type WorkOrderStatus = 
  | 'Aguardando Avaliação' 
  | 'Aguardando Aprovação' 
  | 'Aprovada' 
  | 'Em Execução' 
  | 'Pausada' 
  | 'Aguardando Peça' 
  | 'Finalizada' 
  | 'Entregue' 
  | 'Cancelada';

export interface WorkOrderItem {
  id: string;
  name: string;
  category: 'Serviço' | 'Peça';
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface InspectionItem {
  id: string;
  category: string;
  label: string;
  checked: boolean;
  notes?: string;
}

export interface WorkOrder {
  id: string;
  orderNumber: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  vehicleId: string;
  vehicleModel: string;
  vehiclePlate: string;
  vehicleKm: number;
  technicianName: string;
  entryDate: string;
  deliveryEstimate: string;
  status: WorkOrderStatus;
  items: WorkOrderItem[];
  checklist: InspectionItem[];
  beforePhotos: string[];
  afterPhotos: string[];
  totalAmount: number;
  discount: number;
  finalAmount: number;
  paymentMethod: string;
  paymentStatus: 'Pendente' | 'Pago' | 'Parcelado';
  clientApproved: boolean;
  clientNotes?: string;
  progressPercent: number;
}

export interface ServiceCatalogItem {
  id: string;
  name: string;
  category: 'Detalhamento' | 'Pintura' | 'Mecânica' | 'Estética' | 'Proteção PPF';
  description: string;
  durationMinutes: number;
  basePrice: number;
  technicians: string[];
  imageUrl: string;
  active: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  avatarUrl: string;
  status: 'Ativo' | 'Em Serviço' | 'Ausente';
  completedServicesCount: number;
  rating: number;
  specialties: string[];
}

export interface FinancialTransaction {
  id: string;
  description: string;
  amount: number;
  type: 'receita' | 'despesa';
  date: string;
  category: string;
  paymentMethod: string;
  status: 'Concluído' | 'Pendente';
  clientOrVendor: string;
}

export interface OperationalAlert {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
  timestamp: string;
  vehiclePlate?: string;
  osNumber?: string;
}

export interface Unit {
  id: string;
  name: string;
  city: string;
  state: string;
}
