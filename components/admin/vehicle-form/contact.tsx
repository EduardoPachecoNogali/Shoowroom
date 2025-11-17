"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useVehicleForm } from "@/components/admin/vehicle-form-drawer"

export function VehicleContact() {
  const { formData, updateFormData } = useVehicleForm()

  return (
    <Card className="bg-[#2C3E50]/30 border-[#2C3E50]/50 p-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="whatsapp" className="text-[#F5F1E8]">
            WhatsApp
          </Label>
          <Input
            id="whatsapp"
            value={formData.whatsappNumber || ""}
            onChange={(e) => updateFormData({ whatsappNumber: e.target.value })}
            placeholder="5511999999999"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
          <p className="text-xs text-[#9CA3AF]">Informe o número com DDD, apenas dígitos.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="telefone" className="text-[#F5F1E8]">
            Telefone
          </Label>
          <Input
            id="telefone"
            value={formData.phoneNumber || ""}
            onChange={(e) => updateFormData({ phoneNumber: e.target.value })}
            placeholder="+5511999999999"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="localizacao" className="text-[#F5F1E8]">
          Localização
        </Label>
        <Input
          id="localizacao"
          value={formData.location || ""}
          onChange={(e) => updateFormData({ location: e.target.value })}
          placeholder="Ex: São Paulo - SP"
          className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
        />
      </div>
    </Card>
  )
}
