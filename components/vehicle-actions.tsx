"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCart, Calendar, MessageCircle, Phone } from "lucide-react"
import type { Vehicle } from "@/lib/vehicle-data"
import { generateWhatsAppLink } from "@/lib/utils"

interface VehicleActionsProps {
  vehicle: Vehicle
  onFinancing: () => void
  onTestDrive: () => void
}

export function VehicleActions({ vehicle, onFinancing, onTestDrive }: VehicleActionsProps) {
  const whatsappNumber = vehicle.whatsappNumber?.trim()
  const phoneNumber = vehicle.phoneNumber?.trim()
  const canWhatsApp = Boolean(whatsappNumber)
  const canCall = Boolean(phoneNumber)
  const vehicleName = `${vehicle.brand || "Veículo"} ${vehicle.model || ""}`.trim()

  const handleWhatsApp = () => {
    if (!canWhatsApp) return
    const message = `Olá! Tenho interesse no ${vehicleName} ${vehicle.version ?? ""}.`
    const link = generateWhatsAppLink(whatsappNumber!, message)
    window.open(link, "_blank")
  }

  const handleCall = () => {
    if (!canCall) return
    window.location.href = `tel:${phoneNumber}`
  }

  return (
    <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-sm border border-emerald-500/20">
      <h3 className="text-2xl font-bold text-white mb-6 text-center">Interessado neste veículo?</h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Button size="lg" className="bg-emerald-500 hover:bg-emerald-600 text-white h-14" onClick={onFinancing}>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Simular Financiamento
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 h-14 bg-transparent"
          onClick={onTestDrive}
        >
          <Calendar className="mr-2 h-5 w-5" />
          Agendar Test Drive
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="border-teal-500/50 text-teal-400 hover:bg-teal-500/10 h-14 bg-transparent disabled:opacity-50"
          disabled={!canWhatsApp}
          onClick={handleWhatsApp}
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          WhatsApp
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="border-white/20 text-white hover:bg-white/10 h-14 bg-transparent disabled:opacity-50"
          disabled={!canCall}
          onClick={handleCall}
        >
          <Phone className="mr-2 h-5 w-5" />
          Ligar Agora
        </Button>
      </div>
    </div>
  )
}
