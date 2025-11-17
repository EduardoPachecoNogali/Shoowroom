export interface Vehicle {
  id: string
  brand: string
  model: string
  version: string
  year: number
  price: number
  promotionalPrice?: number
  showPromotionalPrice?: boolean
  costPrice?: number // Admin-only: Cost price paid for the vehicle
  mileage: number
  fuel: string
  transmission: string
  color: string
  engine: string
  power: string
  torque: string
  acceleration: string
  topSpeed: string
  description: string
  features: string[]
  images: string[]
  status: "disponivel" | "reservado" | "vendido"
  isNew: boolean
  location: string
  whatsappNumber: string
  phoneNumber: string
  soldDate?: string // ISO date string when vehicle was sold
  soldPrice?: number // Actual price the vehicle was sold for
  acceptsFinancing?: boolean
  minDownPayment?: number
  maxInstallments?: number
  interestRate?: number
  acceptsTrade?: boolean
  created_at?: string
  updated_at?: string
}

export const vehicles: Vehicle[] = [
  {
    id: "1",
    brand: "Aston Martin",
    model: "DB12",
    version: "Volante",
    year: 2024,
    price: 1850000,
    promotionalPrice: 1750000,
    showPromotionalPrice: true,
    costPrice: 1600000, // Admin-only: Cost price paid for the vehicle
    mileage: 0,
    fuel: "Gasolina",
    transmission: "Automático",
    color: "Verde British Racing",
    engine: "V8 4.0 Biturbo",
    power: "680 cv",
    torque: "800 Nm",
    acceleration: "3.6s",
    topSpeed: "325 km/h",
    description:
      "O Aston Martin DB12 Volante representa o ápice da engenharia britânica de carros esportivos conversíveis. Com seu motor V8 biturbo de 680 cavalos, oferece uma experiência de condução emocionante combinada com luxo incomparável.",
    features: [
      "Teto conversível elétrico",
      "Sistema de som Bang & Olufsen",
      "Bancos em couro Bridge of Weir",
      "Controle de cruzeiro adaptativo",
      "Sistema de navegação premium",
      "Câmera 360 graus",
      "Faróis LED Matrix",
      'Rodas de liga leve 21"',
    ],
    images: [
      "/aston-martin-db12-volante-green-front-view.jpg",
      "/aston-martin-db12-volante-interior-luxury.jpg",
      "/aston-martin-db12-volante-side-profile.jpg",
      "/aston-martin-db12-volante-rear-view.jpg",
    ],
    status: "disponivel",
    isNew: true,
    location: "São Paulo - SP",
    whatsappNumber: "5511999999999",
    phoneNumber: "+5511999999999",
  },
  {
    id: "2",
    brand: "Aston Martin",
    model: "DBX707",
    version: "AMR24 Edition",
    year: 2024,
    price: 2100000,
    showPromotionalPrice: true,
    costPrice: 1900000, // Admin-only: Cost price paid for the vehicle
    mileage: 0,
    fuel: "Gasolina",
    transmission: "Automático",
    color: "Preto Onyx",
    engine: "V8 4.0 Biturbo",
    power: "707 cv",
    torque: "900 Nm",
    acceleration: "3.3s",
    topSpeed: "310 km/h",
    description:
      "O DBX707 AMR24 Edition é o SUV mais potente da Aston Martin, inspirado no carro de segurança da Fórmula 1. Combina performance extrema com praticidade e luxo, sendo o SUV perfeito para quem não aceita compromissos.",
    features: [
      "Edição limitada AMR24",
      "Suspensão pneumática adaptativa",
      "Sistema de escape esportivo",
      "Bancos esportivos aquecidos e ventilados",
      "Teto panorâmico",
      "Sistema de som premium 23 alto-falantes",
      "Head-up display",
      "Pacote carbono exterior",
    ],
    images: [
      "/aston-martin-dbx707-black-suv-front.jpg",
      "/aston-martin-dbx707-interior-dashboard.jpg",
      "/aston-martin-dbx707-side-view-luxury.jpg",
      "/aston-martin-dbx707-rear-lights.jpg",
    ],
    status: "disponivel",
    isNew: true,
    location: "Rio de Janeiro - RJ",
    whatsappNumber: "5521999999999",
    phoneNumber: "+5521999999999",
  },
  {
    id: "3",
    brand: "Aston Martin",
    model: "Vantage",
    version: "Roadster",
    year: 2023,
    price: 1450000,
    promotionalPrice: 1350000,
    showPromotionalPrice: true,
    costPrice: 1200000, // Admin-only: Cost price paid for the vehicle
    mileage: 2500,
    fuel: "Gasolina",
    transmission: "Automático",
    color: "Prata Tungsten",
    engine: "V8 4.0 Biturbo",
    power: "665 cv",
    torque: "800 Nm",
    acceleration: "3.5s",
    topSpeed: "314 km/h",
    description:
      "O Aston Martin Vantage Roadster 2023 é um esportivo puro-sangue que oferece a emoção de dirigir a céu aberto. Com apenas 2.500 km rodados, este exemplar está em estado de zero quilômetro e pronto para proporcionar experiências inesquecíveis.",
    features: [
      "Capota elétrica retrátil",
      "Modo de condução Track",
      "Diferencial eletrônico",
      "Freios carbono-cerâmica",
      "Sistema de escape esportivo Akrapovic",
      "Bancos esportivos em Alcantara",
      "Volante em couro e fibra de carbono",
      'Rodas forjadas 20"',
    ],
    images: [
      "/aston-martin-vantage-roadster-silver-convertible.jpg",
      "/aston-martin-vantage-roadster-cockpit-interior.jpg",
      "/aston-martin-vantage-roadster-side-open-top.jpg",
      "/aston-martin-vantage-roadster-rear-angle.jpg",
    ],
    status: "disponivel",
    isNew: false,
    location: "Brasília - DF",
    whatsappNumber: "5561999999999",
    phoneNumber: "+5561999999999",
  },
]
