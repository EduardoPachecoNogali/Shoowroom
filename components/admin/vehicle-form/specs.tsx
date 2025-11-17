"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { useVehicleForm } from "@/components/admin/vehicle-form-drawer"

export function VehicleSpecs() {
  const { formData, updateFormData } = useVehicleForm()

  return (
    <Card className="bg-[#2C3E50]/30 border-[#2C3E50]/50 p-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="motor" className="text-[#F5F1E8]">
            Motor
          </Label>
          <Input
            id="motor"
            value={formData.engine || ""}
            onChange={(e) => updateFormData({ engine: e.target.value })}
            placeholder="Ex: V8 4.0 Biturbo"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="potencia" className="text-[#F5F1E8]">
            Potência
          </Label>
          <Input
            id="potencia"
            value={formData.power || ""}
            onChange={(e) => updateFormData({ power: e.target.value })}
            placeholder="Ex: 680 cv"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="torque" className="text-[#F5F1E8]">
            Torque
          </Label>
          <Input
            id="torque"
            value={formData.torque || ""}
            onChange={(e) => updateFormData({ torque: e.target.value })}
            placeholder="Ex: 800 Nm"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="aceleracao" className="text-[#F5F1E8]">
            0-100 km/h
          </Label>
          <Input
            id="aceleracao"
            value={formData.acceleration || ""}
            onChange={(e) => updateFormData({ acceleration: e.target.value })}
            placeholder="Ex: 3.5s"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="velocidadeMaxima" className="text-[#F5F1E8]">
            Velocidade Máxima
          </Label>
          <Input
            id="velocidadeMaxima"
            value={formData.topSpeed || ""}
            onChange={(e) => updateFormData({ topSpeed: e.target.value })}
            placeholder="Ex: 325 km/h"
            className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
          />
        </div>
      </div>
    </Card>
  )
}
