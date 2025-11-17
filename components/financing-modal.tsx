"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import type { Vehicle } from "@/lib/vehicle-data"
import { formatPrice } from "@/lib/utils"

interface FinancingModalProps {
  isOpen: boolean
  onClose: () => void
  vehicle: Vehicle
}

export function FinancingModal({ isOpen, onClose, vehicle }: FinancingModalProps) {
  const showPromo =
    Boolean(vehicle.promotionalPrice) && vehicle.showPromotionalPrice !== false
  const vehiclePrice =
    showPromo && vehicle.promotionalPrice
      ? vehicle.promotionalPrice
      : vehicle.price ?? 0
  const hasPrice = vehiclePrice > 0
  const [downPayment, setDownPayment] = useState(() => (hasPrice ? vehiclePrice * 0.3 : 0))
  const [months, setMonths] = useState(48)
  const interestRate = 0.0099 // 0.99% ao mês

  useEffect(() => {
    setDownPayment(hasPrice ? vehiclePrice * 0.3 : 0)
  }, [vehiclePrice, hasPrice])

  const financedAmount = hasPrice ? vehiclePrice - downPayment : 0
  const monthlyPayment = hasPrice
    ? (financedAmount * (interestRate * Math.pow(1 + interestRate, months))) /
      (Math.pow(1 + interestRate, months) - 1)
    : 0
  const totalAmount = hasPrice ? monthlyPayment * months + downPayment : 0

  if (!hasPrice) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="bg-slate-900 border-white/10 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Simulação de Financiamento</DialogTitle>
            <p className="text-white/60">
              {vehicle.brand || "Marca não informada"} {vehicle.model || ""} {vehicle.version || ""}
            </p>
          </DialogHeader>
          <div className="py-8 text-center text-white/70">
            Informe o preço do veículo para habilitar a simulação de financiamento.
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-white/10 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Simulação de Financiamento</DialogTitle>
            <p className="text-white/60">
              {vehicle.brand || "Marca não informada"} {vehicle.model || ""} {vehicle.version || ""}
            </p>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Down Payment */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Entrada</Label>
              <span className="text-lg font-semibold text-emerald-400">{formatPrice(downPayment)}</span>
            </div>
            <Slider
              value={[downPayment]}
              onValueChange={(value) => setDownPayment(value[0])}
              min={vehiclePrice * 0.2}
              max={vehiclePrice * 0.8}
              step={1000}
              className="[&_[role=slider]]:bg-emerald-500 [&_[role=slider]]:border-emerald-500"
            />
            <p className="text-sm text-white/60">{((downPayment / vehiclePrice) * 100).toFixed(0)}% do valor total</p>
          </div>

          {/* Months */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Prazo</Label>
              <span className="text-lg font-semibold text-emerald-400">{months} meses</span>
            </div>
            <Slider
              value={[months]}
              onValueChange={(value) => setMonths(value[0])}
              min={12}
              max={84}
              step={12}
              className="[&_[role=slider]]:bg-emerald-500 [&_[role=slider]]:border-emerald-500"
            />
          </div>

          {/* Results */}
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/60 mb-1">Parcela Mensal</p>
              <p className="text-2xl font-bold text-emerald-400">{formatPrice(monthlyPayment)}</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/60 mb-1">Valor Financiado</p>
              <p className="text-xl font-semibold text-white">{formatPrice(financedAmount)}</p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <p className="text-sm text-white/60 mb-1">Total a Pagar</p>
              <p className="text-xl font-semibold text-white">{formatPrice(totalAmount)}</p>
            </div>
          </div>

          <p className="text-xs text-white/40 text-center">
            * Simulação com taxa de {(interestRate * 100).toFixed(2)}% ao mês. Valores sujeitos a aprovação de crédito.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
