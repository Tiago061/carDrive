import { 
  Unit, 
  Vehicle, 
  Client, 
  Appointment, 
  WorkOrder, 
  ServiceCatalogItem, 
  TeamMember, 
  FinancialTransaction,
  OperationalAlert 
} from '../types';

export const mockUnits: Unit[] = [
  { id: 'u1', name: 'Matriz - Jardins SP', city: 'São Paulo', state: 'SP' },
  { id: 'u2', name: 'Unidade - Alphaville', city: 'Barueri', state: 'SP' },
];

export const mockTeamMembers: TeamMember[] = [
  {
    id: 't1',
    name: 'Lucas Silveira',
    role: 'Master Detailer & PPF',
    email: 'lucas@maxgarage.com.br',
    phone: '(11) 98765-4321',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    status: 'Em Serviço',
    completedServicesCount: 142,
    rating: 4.9,
    specialties: ['Vitrificação 9H', 'Envelopamento PPF', 'Polimento Técnico']
  },
  {
    id: 't2',
    name: 'Marcos Vinicius',
    role: 'Especialista em Pintura & Funilaria',
    email: 'marcos@maxgarage.com.br',
    phone: '(11) 99876-5432',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    status: 'Ativo',
    completedServicesCount: 98,
    rating: 5.0,
    specialties: ['Pintura Localizada', 'Correção de Pintura', 'Customização de Rodas']
  },
  {
    id: 't3',
    name: 'Gabriel Costa',
    role: 'Engenheiro Mecânico Performance',
    email: 'gabriel@maxgarage.com.br',
    phone: '(11) 97654-3210',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    status: 'Em Serviço',
    completedServicesCount: 215,
    rating: 4.95,
    specialties: ['Mecânica Esportiva', 'Freios Brembo', 'Revisão Geral']
  },
  {
    id: 't4',
    name: 'André Souza',
    role: 'Técnico de Higienização & Couros',
    email: 'andre@maxgarage.com.br',
    phone: '(11) 96543-2109',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    status: 'Ativo',
    completedServicesCount: 87,
    rating: 4.85,
    specialties: ['Higienização Interna', 'Tratamento de Couros', 'Descontaminação']
  }
];

export const mockServices: ServiceCatalogItem[] = [
  {
    id: 's1',
    name: 'Vitrificação Cerâmica Gtechniq 9H',
    category: 'Proteção PPF',
    description: 'Aplicação de camada de quartzo cerâmico de altíssima dureza com hidrofobia extrema e brilho profundo por 3 anos.',
    durationMinutes: 360,
    basePrice: 3800,
    technicians: ['Lucas Silveira', 'Marcos Vinicius'],
    imageUrl: '/assets/detail_ceramic.png',
    active: true
  },
  {
    id: 's2',
    name: 'Polimento Técnico 3 Etapas',
    category: 'Detalhamento',
    description: 'Eliminação de 95% de riscos, teias de aranha e marcas de boina na pintura com composto de corte, refino e lustro italiano.',
    durationMinutes: 240,
    basePrice: 2200,
    technicians: ['Lucas Silveira', 'André Souza'],
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=600',
    active: true
  },
  {
    id: 's3',
    name: 'Pintura Personalizada de Pinças Brembo',
    category: 'Pintura',
    description: 'Pintura epóxi de alta temperatura nas pinças de freio com decalque personalizado Porsche / Brembo / AMG.',
    durationMinutes: 180,
    basePrice: 1600,
    technicians: ['Marcos Vinicius'],
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600',
    active: true
  },
  {
    id: 's4',
    name: 'Envelopamento PPF Full Body Transparent Satin',
    category: 'Proteção PPF',
    description: 'Proteção total da lataria com película autorregenerativa XPEL Ultimate Plus com 10 anos de garantia.',
    durationMinutes: 960,
    basePrice: 18500,
    technicians: ['Lucas Silveira'],
    imageUrl: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=600',
    active: true
  },
  {
    id: 's5',
    name: 'Revisão Preventiva & Troca de Óleo High Performance',
    category: 'Mecânica',
    description: 'Troca de óleo sintético Motul 300V, filtro K&N, sangria do fluido de freio racing e diagnóstico completo por scanner.',
    durationMinutes: 120,
    basePrice: 1950,
    technicians: ['Gabriel Costa'],
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=600',
    active: true
  },
  {
    id: 's6',
    name: 'Higienização Detalhada da Cabine + Ozonização',
    category: 'Estética',
    description: 'Limpeza a vácuo técnica de teto, alcarpetes, portas e condicionamento hidratação de couro natural com perfume artesanal.',
    durationMinutes: 150,
    basePrice: 980,
    technicians: ['André Souza'],
    imageUrl: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=600',
    active: true
  }
];

export const mockClients: Client[] = [
  {
    id: 'c1',
    name: 'Dr. Roberto Albuquerque',
    cpf: '142.859.308-45',
    phone: '(11) 99123-4567',
    email: 'roberto.albuquerque@advocacia.com.br',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    totalSpent: 42500,
    totalVisits: 8,
    vehiclesCount: 2,
    lastVisit: '2026-07-10',
    nextAppointment: '2026-07-18 10:00',
    notes: 'Cliente VIP exigente. Prefere café expresso e lavagem sem produtos ácidos.'
  },
  {
    id: 'c2',
    name: 'Felipe Massa Jr.',
    cpf: '219.483.109-12',
    phone: '(11) 98877-6655',
    email: 'felipe.massa@racing.com.br',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    totalSpent: 68900,
    totalVisits: 14,
    vehiclesCount: 3,
    lastVisit: '2026-07-14',
    nextAppointment: '2026-07-18 14:30',
    notes: 'Piloto amador. Sempre verifica o aperto das porcas das rodas de liga leve.'
  },
  {
    id: 'c3',
    name: 'Camila Siqueira',
    cpf: '382.910.455-89',
    phone: '(11) 97766-5544',
    email: 'camila.siqueira@investments.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    totalSpent: 28400,
    totalVisits: 5,
    vehiclesCount: 1,
    lastVisit: '2026-06-28',
    nextAppointment: '2026-07-19 11:00',
    notes: 'Utiliza o carro aos finais de semana na fazenda.'
  },
  {
    id: 'c4',
    name: 'Henrique Prado',
    cpf: '091.234.567-33',
    phone: '(11) 96655-4433',
    email: 'henrique.prado@techcorporate.io',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    totalSpent: 19800,
    totalVisits: 4,
    vehiclesCount: 1,
    lastVisit: '2026-07-02',
    nextAppointment: '2026-07-20 09:00',
    notes: 'Entusiasta de carros alemães V8.'
  }
];

export const mockVehicles: Vehicle[] = [
  {
    id: 'v1',
    make: 'Porsche',
    model: '911 GT3 RS (992)',
    year: 2024,
    color: 'Cinza Nardo / Azul Elétrico',
    licensePlate: 'PCH9111',
    vin: 'WP0ZZZ99ZPS291083',
    km: 4850,
    ownerId: 'c1',
    ownerName: 'Dr. Roberto Albuquerque',
    ownerPhone: '(11) 99123-4567',
    ownerEmail: 'roberto.albuquerque@advocacia.com.br',
    photoUrl: '/assets/hero_porsche.png',
    status: 'Na Oficina',
    lastService: 'Polimento Técnico & Aplicação PPF',
    recommendedService: 'Manutenção da Camada Cerâmica (6 meses)',
    checkInDate: '2026-07-18 08:30',
    timeline: [
      { title: 'Check-in na Oficina', description: 'Recepção e vistoria inicial de 42 pontos efetuada.', timestamp: '08:30', completed: true },
      { title: 'Higienização de Entrada', description: 'Descontaminação ferrosa e lavagem técnica de chassis.', timestamp: '09:15', completed: true },
      { title: 'Vitrificação Cerâmica 9H', description: 'Aplicação do revestimento Gtechniq na pintura e pinças.', timestamp: '10:45', completed: true, active: true },
      { title: 'Cura Térmica por Infravermelho', description: 'Estufa de secagem a 60°C por 2 horas.', timestamp: 'Pendente', completed: false },
      { title: 'Inspeção Final & Entrega', description: 'Aprovação do gestor de qualidade e liberação ao cliente.', timestamp: 'Pendente', completed: false }
    ]
  },
  {
    id: 'v2',
    make: 'Audi',
    model: 'RS6 Avant Dynamic Package',
    year: 2023,
    color: 'Preto Mythos Metálico',
    licensePlate: 'AUD0RS6',
    vin: 'WAUZZZ4K1PN082914',
    km: 18200,
    ownerId: 'c2',
    ownerName: 'Felipe Massa Jr.',
    ownerPhone: '(11) 98877-6655',
    ownerEmail: 'felipe.massa@racing.com.br',
    photoUrl: '/assets/audi_rs6.png',
    status: 'Na Oficina',
    lastService: 'Troca de Óleo Sintético & Pastilhas Cerâmicas',
    recommendedService: 'Alinhamento 3D Laser de alta precisão',
    checkInDate: '2026-07-17 14:00',
    timeline: [
      { title: 'Check-in na Oficina', description: 'Recepção efetuada.', timestamp: '14:00', completed: true },
      { title: 'Diagnóstico Eletrônico Scanner', description: 'Varredura dos módulos ECU e suspensão a ar.', timestamp: '14:30', completed: true },
      { title: 'Manutenção Mecânica Performance', description: 'Substituição de fluídos e sangria de freios.', timestamp: '16:00', completed: true },
      { title: 'Detalhamento de Rodas & Pinças', description: 'Polimento e pintura das pinças em Vermelho Racing.', timestamp: '09:00', completed: true, active: true },
      { title: 'Inspeção de Entrega', description: 'Teste de rodagem e entrega programada.', timestamp: 'Pendente', completed: false }
    ]
  },
  {
    id: 'v3',
    make: 'BMW',
    model: 'M3 Competition xDrive',
    year: 2024,
    color: 'Verde Isle of Man',
    licensePlate: 'BMW3M33',
    vin: 'WBS33AY050FP91823',
    km: 9400,
    ownerId: 'c4',
    ownerName: 'Henrique Prado',
    ownerPhone: '(11) 96655-4433',
    ownerEmail: 'henrique.prado@techcorporate.io',
    photoUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    status: 'Aguardando Peça',
    lastService: 'Revisão dos 10.000 KM',
    recommendedService: 'Filtros Esportivos K&N',
    checkInDate: '2026-07-16 11:00',
    timeline: [
      { title: 'Check-in', description: 'Entrada na matriz.', timestamp: '11:00', completed: true },
      { title: 'Aguardando Disco de Freio Flutuante', description: 'Pedido em transporte expresso vindo da fábrica em SP.', timestamp: 'Em andamento', completed: false, active: true },
      { title: 'Montagem & Teste de Bancada', description: 'Instalação programada.', timestamp: 'Pendente', completed: false }
    ]
  },
  {
    id: 'v4',
    make: 'Mercedes-AMG',
    model: 'GT Black Series V8 Biturbo',
    year: 2022,
    color: 'Magno Magmabeam / Carbono',
    licensePlate: 'AMG0001',
    vin: 'WDD1903791A098712',
    km: 2100,
    ownerId: 'c3',
    ownerName: 'Camila Siqueira',
    ownerPhone: '(11) 97766-5544',
    ownerEmail: 'camila.siqueira@investments.com',
    photoUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    status: 'Pronto para Entrega',
    lastService: 'Envelopamento PPF Satin & Detalhamento de Carbono',
    recommendedService: 'Inspeção Anual de Colecionador',
    checkInDate: '2026-07-15 09:00',
    timeline: [
      { title: 'Entrada & Lavagem Técnica', description: 'Executada com água deionizada.', timestamp: '09:00', completed: true },
      { title: 'Envelopamento PPF Satin Completo', description: 'Película XPEL aplicada com acabamento sem emendas.', timestamp: 'Concluído', completed: true },
      { title: 'Inspeção Final do Gestor', description: 'Carro limpo, revisado e aguardando retirada do cliente.', timestamp: 'Hoje 17:00', completed: true }
    ]
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: 'ap1',
    clientId: 'c1',
    clientName: 'Dr. Roberto Albuquerque',
    clientPhone: '(11) 99123-4567',
    vehicleId: 'v1',
    vehicleModel: 'Porsche 911 GT3 RS',
    vehiclePlate: 'PCH9111',
    serviceNames: ['Vitrificação Cerâmica Gtechniq 9H', 'Higienização Detalhada'],
    date: '2026-07-18',
    time: '08:30',
    durationMinutes: 360,
    technicianName: 'Lucas Silveira',
    observations: 'Cliente solicitou proteção extra no para-choque frontal de carbono.',
    estimatedValue: 4780,
    status: 'Em Atendimento',
    unitId: 'u1'
  },
  {
    id: 'ap2',
    clientId: 'c2',
    clientName: 'Felipe Massa Jr.',
    clientPhone: '(11) 98877-6655',
    vehicleId: 'v2',
    vehicleModel: 'Audi RS6 Avant',
    vehiclePlate: 'AUD0RS6',
    serviceNames: ['Pintura Personalizada de Pinças Brembo'],
    date: '2026-07-18',
    time: '14:30',
    durationMinutes: 180,
    technicianName: 'Marcos Vinicius',
    observations: 'Pinças na cor Vermelho Ferrari com logotipo Brembo em branco.',
    estimatedValue: 1600,
    status: 'Cliente Chegou',
    unitId: 'u1'
  },
  {
    id: 'ap3',
    clientId: 'c3',
    clientName: 'Camila Siqueira',
    clientPhone: '(11) 97766-5544',
    vehicleId: 'v4',
    vehicleModel: 'Mercedes-AMG GT Black Series',
    vehiclePlate: 'AMG0001',
    serviceNames: ['Inspeção Final & Retirada de Veículo'],
    date: '2026-07-18',
    time: '17:00',
    durationMinutes: 45,
    technicianName: 'Lucas Silveira',
    observations: 'Cliente trará reboque fechado para transporte.',
    estimatedValue: 0,
    status: 'Confirmado',
    unitId: 'u1'
  },
  {
    id: 'ap4',
    clientId: 'c4',
    clientName: 'Henrique Prado',
    clientPhone: '(11) 96655-4433',
    vehicleId: 'v3',
    vehicleModel: 'BMW M3 Competition',
    vehiclePlate: 'BMW3M33',
    serviceNames: ['Revisão Preventiva & Troca de Óleo'],
    date: '2026-07-19',
    time: '09:00',
    durationMinutes: 120,
    technicianName: 'Gabriel Costa',
    observations: 'Verificar ruído sutil na suspensão dianteira esquerda em lombadas.',
    estimatedValue: 1950,
    status: 'Pendente',
    unitId: 'u1'
  }
];

export const mockWorkOrders: WorkOrder[] = [
  {
    id: 'os1',
    orderNumber: 'OS-2026-089',
    clientId: 'c1',
    clientName: 'Dr. Roberto Albuquerque',
    clientPhone: '(11) 99123-4567',
    vehicleId: 'v1',
    vehicleModel: 'Porsche 911 GT3 RS (992)',
    vehiclePlate: 'PCH9111',
    vehicleKm: 4850,
    technicianName: 'Lucas Silveira',
    entryDate: '2026-07-18 08:30',
    deliveryEstimate: '2026-07-18 18:00',
    status: 'Em Execução',
    items: [
      { id: 'item1', name: 'Vitrificação Cerâmica Gtechniq 9H', category: 'Serviço', quantity: 1, unitPrice: 3800, totalPrice: 3800 },
      { id: 'item2', name: 'Higienização de Cabine + Ozônio', category: 'Serviço', quantity: 1, unitPrice: 980, totalPrice: 980 },
      { id: 'item3', name: 'Descontaminante Ferroso Koch Chemie 1L', category: 'Peça', quantity: 1, unitPrice: 180, totalPrice: 180 }
    ],
    checklist: [
      { id: 'chk1', category: 'Lataria & Pintura', label: 'Inspeção de riscos superficiais com luz infravermelha', checked: true, notes: 'Micro riscos no capô eliminados' },
      { id: 'chk2', category: 'Rodas & Freios', label: 'Verificação do estado das pinças de freio Brembo', checked: true, notes: '100% integras' },
      { id: 'chk3', category: 'Interior', label: 'Proteção plástica de bancos de concha em carbono', checked: true },
      { id: 'chk4', category: 'Fluidos', label: 'Nível de combustível e fluidos inspecionados', checked: true, notes: 'Tanque 3/4 cheio' }
    ],
    beforePhotos: [
      '/assets/hero_porsche.png',
      '/assets/detail_ceramic.png'
    ],
    afterPhotos: [
      '/assets/hero_porsche.png'
    ],
    totalAmount: 4960,
    discount: 180,
    finalAmount: 4780,
    paymentMethod: 'Cartão de Crédito em 4x',
    paymentStatus: 'Pago',
    clientApproved: true,
    clientNotes: 'Autorizo a realização de vitrificação nas rodas forjadas.',
    progressPercent: 75
  },
  {
    id: 'os2',
    orderNumber: 'OS-2026-088',
    clientId: 'c2',
    clientName: 'Felipe Massa Jr.',
    clientPhone: '(11) 98877-6655',
    vehicleId: 'v2',
    vehicleModel: 'Audi RS6 Avant',
    vehiclePlate: 'AUD0RS6',
    vehicleKm: 18200,
    technicianName: 'Marcos Vinicius',
    entryDate: '2026-07-17 14:00',
    deliveryEstimate: '2026-07-18 17:00',
    status: 'Em Execução',
    items: [
      { id: 'item4', name: 'Pintura Personalizada de Pinças Brembo', category: 'Serviço', quantity: 1, unitPrice: 1600, totalPrice: 1600 },
      { id: 'item5', name: 'Tinta Epóxi Alta Temperatura VHT High Temp', category: 'Peça', quantity: 2, unitPrice: 150, totalPrice: 300 }
    ],
    checklist: [
      { id: 'chk5', category: 'Lataria & Pintura', label: 'Inspeção de arranhões no difusor traseiro', checked: true },
      { id: 'chk6', category: 'Rodas & Freios', label: 'Desmontagem das 4 rodas de 22 polegadas', checked: true }
    ],
    beforePhotos: [
      '/assets/audi_rs6.png'
    ],
    afterPhotos: [
      '/assets/audi_rs6.png'
    ],
    totalAmount: 1900,
    discount: 0,
    finalAmount: 1900,
    paymentMethod: 'PIX Instantâneo',
    paymentStatus: 'Pendente',
    clientApproved: true,
    progressPercent: 50
  }
];

export const mockTransactions: FinancialTransaction[] = [
  {
    id: 'f1',
    description: 'Recebimento OS-2026-089 (Dr. Roberto Albuquerque)',
    amount: 4780,
    type: 'receita',
    date: '2026-07-18',
    category: 'Serviços de Estética Automotiva',
    paymentMethod: 'Cartão de Crédito',
    status: 'Concluído',
    clientOrVendor: 'Dr. Roberto Albuquerque'
  },
  {
    id: 'f2',
    description: 'Compra de Insumos Gtechniq & Películas XPEL',
    amount: 12400,
    type: 'despesa',
    date: '2026-07-17',
    category: 'Insumos & Produtos',
    paymentMethod: 'Transferência Bancária',
    status: 'Concluído',
    clientOrVendor: 'XPEL Brasil Distribuidora'
  },
  {
    id: 'f3',
    description: 'Recebimento OS-2026-085 (Camila Siqueira - PPF GT Black Series)',
    amount: 18500,
    type: 'receita',
    date: '2026-07-15',
    category: 'Proteção PPF',
    paymentMethod: 'PIX',
    status: 'Concluído',
    clientOrVendor: 'Camila Siqueira'
  },
  {
    id: 'f4',
    description: 'Manutenção de Elevador Hidráulico e Iluminação LED',
    amount: 3200,
    type: 'despesa',
    date: '2026-07-12',
    category: 'Manutenção da Oficina',
    paymentMethod: 'Boleto',
    status: 'Concluído',
    clientOrVendor: 'AutoEquip Manutenções SP'
  }
];

export const mockAlerts: OperationalAlert[] = [
  {
    id: 'a1',
    title: 'Peça Pendente em Transporte Express',
    description: 'Disco de Freio Cerâmico para BMW M3 (BMW3M33) em atraso na transportadora.',
    severity: 'high',
    timestamp: 'Há 25 minutos',
    vehiclePlate: 'BMW3M33',
    osNumber: 'OS-2026-087'
  },
  {
    id: 'a2',
    title: 'Estufa de Cura Cerâmica Pronta',
    description: 'Ciclo de secagem do Porsche 911 GT3 RS concluído. Pronto para inspeção final.',
    severity: 'medium',
    timestamp: 'Há 1 hora',
    vehiclePlate: 'PCH9111',
    osNumber: 'OS-2026-089'
  }
];
