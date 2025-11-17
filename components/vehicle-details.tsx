import { Badge } from "@/components/ui/badge"
import type { Vehicle } from "@/lib/vehicle-data"
import { formatPrice } from "@/lib/utils"
import { Calendar, Gauge, Fuel, Cog, Palette, MapPin } from "lucide-react"

interface VehicleDetailsProps {
  vehicle: Vehicle
}

export function VehicleDetails({ vehicle }: VehicleDetailsProps) {
  const formatText = (value?: string | null, fallback = "Não informado") =>
    value && value.trim().length > 0 ? value : fallback

  const brandLabel = vehicle.brand && vehicle.brand.trim().length > 0 ? vehicle.brand : "Marca não informada"
  const modelLabel = vehicle.model && vehicle.model.trim().length > 0 ? vehicle.model : ""
  const basePrice = vehicle.price ?? null
  const showPromo =
    Boolean(vehicle.promotionalPrice) && vehicle.showPromotionalPrice !== false
  const promoPrice = showPromo ? vehicle.promotionalPrice ?? null : null
  const displayPrice = promoPrice ?? basePrice

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-4xl md:text-5xl font-bold text-[#F5F1E8]">
              {brandLabel} {modelLabel}
            </h2>
            {vehicle.status === "disponivel" && (
              <Badge className="bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30">Disponível</Badge>
            )}
            {vehicle.status === "reservado" && (
              <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Reservado</Badge>
            )}
            {vehicle.isNew && <Badge className="bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30">0 KM</Badge>}
          </div>

          <p className="text-xl text-[#9CA3AF]">{formatText(vehicle.version)}</p>
        </div>

        <div className="space-y-2">
          {promoPrice ? (
            <>
              {basePrice && <p className="text-[#9CA3AF] line-through text-lg">{formatPrice(basePrice)}</p>}
              <p className="text-4xl font-bold text-[#D4AF37]">{formatPrice(promoPrice)}</p>
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Oferta Especial</Badge>
            </>
          ) : displayPrice ? (
            <p className="text-4xl font-bold text-[#F5F1E8]">{formatPrice(displayPrice)}</p>
          ) : (
            <p className="text-2xl font-semibold text-[#9CA3AF]">Valor sob consulta</p>
          )}
        </div>
      </div>

      {/* Quick Info Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <Calendar className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Ano</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">{vehicle.year ?? "Não informado"}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <Gauge className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Quilometragem</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">
            {vehicle.mileage !== null && vehicle.mileage !== undefined
              ? `${vehicle.mileage.toLocaleString("pt-BR")} km`
              : "Não informado"}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <Fuel className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Combustível</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">{formatText(vehicle.fuel)}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <Cog className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Câmbio</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">{formatText(vehicle.transmission)}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <Palette className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Cor</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">{formatText(vehicle.color)}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <MapPin className="h-5 w-5 text-[#D4AF37] mb-2" />
          <p className="text-sm text-[#9CA3AF]">Localização</p>
          <p className="text-lg font-semibold text-[#F5F1E8]">{formatText(vehicle.location)}</p>
        </div>
      </div>

      {/* Description */}
      <div className="p-6 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
        <h3 className="text-xl font-semibold text-[#F5F1E8] mb-3">Sobre este veículo</h3>
        <p className="text-[#9CA3AF] leading-relaxed">
          {formatText(vehicle.description, "Descrição ainda não informada.")}
        </p>
      </div>

      {/* Specifications */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <h3 className="text-xl font-semibold text-[#F5F1E8] mb-4">Especificações Técnicas</h3>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-[#9CA3AF]">Motor</dt>
              <dd className="text-[#F5F1E8] font-medium">{formatText(vehicle.engine)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9CA3AF]">Potência</dt>
              <dd className="text-[#F5F1E8] font-medium">{formatText(vehicle.power)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9CA3AF]">Torque</dt>
              <dd className="text-[#F5F1E8] font-medium">{formatText(vehicle.torque)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9CA3AF]">0-100 km/h</dt>
              <dd className="text-[#F5F1E8] font-medium">{formatText(vehicle.acceleration)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#9CA3AF]">Velocidade Máxima</dt>
              <dd className="text-[#F5F1E8] font-medium">{formatText(vehicle.topSpeed)}</dd>
            </div>
          </dl>
        </div>

        <div className="p-6 rounded-xl bg-[#2C3E50]/30 backdrop-blur-sm border border-[#3E5266]">
          <h3 className="text-xl font-semibold text-[#F5F1E8] mb-4">Equipamentos</h3>
          <ul className="space-y-2">
            {vehicle.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-[#9CA3AF]">
                <span className="text-[#D4AF37] mt-1">•</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
