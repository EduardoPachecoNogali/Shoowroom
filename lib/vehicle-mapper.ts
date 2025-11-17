import { Vehicle } from "./vehicle-data"

export interface DbVehicle {
  id: string
  brand: string
  model: string
  version: string
  year: number
  price: number
  promotional_price?: number | null
  cost_price?: number | null
  mileage: number
  fuel: string
  transmission: string
  color: string
  engine: string
  power: string
  torque: string
  acceleration: string
  top_speed: string
  description: string
  features: string[] | null
  images: string[] | null
  status: "disponivel" | "reservado" | "vendido"
  is_new: boolean
  location: string
  whatsapp_number: string
  phone_number: string
  sold_date?: string | null
  sold_price?: number | null
  show_promotional_price?: boolean | null
  created_at?: string | null
  updated_at?: string | null
}

export function mapVehicleFromDb(vehicle: DbVehicle): Vehicle {
  return {
    id: vehicle.id,
    brand: vehicle.brand,
    model: vehicle.model,
    version: vehicle.version,
    year: vehicle.year,
    price: Number(vehicle.price),
    promotionalPrice: vehicle.promotional_price ?? undefined,
    costPrice: vehicle.cost_price ?? undefined,
    mileage: vehicle.mileage,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    color: vehicle.color,
    engine: vehicle.engine,
    power: vehicle.power,
    torque: vehicle.torque,
    acceleration: vehicle.acceleration,
    topSpeed: vehicle.top_speed,
    description: vehicle.description,
    features: vehicle.features ?? [],
    images: vehicle.images ?? [],
    status: vehicle.status,
    isNew: vehicle.is_new,
    location: vehicle.location,
    whatsappNumber: vehicle.whatsapp_number,
    phoneNumber: vehicle.phone_number,
    soldDate: vehicle.sold_date ?? undefined,
    soldPrice: vehicle.sold_price ?? undefined,
    showPromotionalPrice: vehicle.show_promotional_price ?? true,
    created_at: vehicle.created_at ?? undefined,
    updated_at: vehicle.updated_at ?? undefined,
  }
}

export function mapVehicleToDb(vehicle: Partial<Vehicle>): Partial<DbVehicle> {
  const mapped: Partial<DbVehicle> = {
    brand: vehicle.brand,
    model: vehicle.model,
    version: vehicle.version,
    year: vehicle.year,
    price: vehicle.price,
    promotional_price: vehicle.promotionalPrice,
    cost_price: vehicle.costPrice,
    mileage: vehicle.mileage,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    color: vehicle.color,
    engine: vehicle.engine,
    power: vehicle.power,
    torque: vehicle.torque,
    acceleration: vehicle.acceleration,
    top_speed: vehicle.topSpeed,
    description: vehicle.description,
    features: vehicle.features ?? [],
    images: vehicle.images ?? [],
    status: vehicle.status,
    is_new: vehicle.isNew,
    location: vehicle.location,
    whatsapp_number: vehicle.whatsappNumber,
    phone_number: vehicle.phoneNumber,
    sold_date: vehicle.soldDate,
    sold_price: vehicle.soldPrice,
    show_promotional_price: vehicle.showPromotionalPrice,
    created_at: vehicle.created_at,
    updated_at: vehicle.updated_at,
  }

  return Object.fromEntries(Object.entries(mapped).filter(([, value]) => value !== undefined))
}
