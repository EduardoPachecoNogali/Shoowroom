"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { useVehicleForm } from "@/components/admin/vehicle-form-drawer"

export function VehicleFinancing() {
  const { formData, updateFormData } = useVehicleForm()

  return (
    <Card className="bg-[#2C3E50]/30 border-[#2C3E50]/50 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <Label className="text-[#F5F1E8]">Aceita Financiamento</Label>
          <p className="text-sm text-[#9CA3AF]">Permitir simulação de financiamento para este veículo</p>
        </div>
        <Switch
          checked={formData.acceptsFinancing || false}
          onCheckedChange={(checked) => updateFormData({ acceptsFinancing: checked })}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="entradaMinima" className="text-[#F5F1E8]">
            Entrada Mínima (%)
          </Label>
          <Input
            id="entradaMinima"
            type="number"
            value={formData.minDownPayment || 20}
            onChange={(e) => updateFormData({ minDownPayment: Number.parseInt(e.target.value) })}
            placeholder="20"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="parcelasMax" className="text-[#F5F1E8]">
            Parcelas Máximas
          </Label>
          <Input
            id="parcelasMax"
            type="number"
            value={formData.maxInstallments || 60}
            onChange={(e) => updateFormData({ maxInstallments: Number.parseInt(e.target.value) })}
            placeholder="60"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="taxaJuros" className="text-[#F5F1E8]">
            Taxa de Juros (% a.m.)
          </Label>
          <Input
            id="taxaJuros"
            type="number"
            step="0.01"
            value={formData.interestRate || 1.99}
            onChange={(e) => updateFormData({ interestRate: Number.parseFloat(e.target.value) })}
            placeholder="1.99"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#2C3E50]">
        <div className="space-y-0.5">
          <Label className="text-[#F5F1E8]">Aceita Troca</Label>
          <p className="text-sm text-[#9CA3AF]">Permitir troca por outro veículo</p>
        </div>
        <Switch
          checked={formData.acceptsTrade || false}
          onCheckedChange={(checked) => updateFormData({ acceptsTrade: checked })}
        />
      </div>
    </Card>
  )
}
