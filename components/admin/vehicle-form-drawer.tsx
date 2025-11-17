"use client"

import React from "react"

import { useState, useEffect, useContext } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Save, X } from "lucide-react"
import { VehicleBasicInfo } from "./vehicle-form/basic-info"
import { VehicleImages } from "./vehicle-form/images"
import { VehicleSalesInfo } from "./vehicle-form/sales-info"
import { VehicleSpecs } from "./vehicle-form/specs"
import { VehicleFinancing } from "./vehicle-form/financing"
import { VehicleContact } from "./vehicle-form/contact"
import { useCreateVehicle, useUpdateVehicle, useVehicle } from "@/lib/hooks/use-vehicles"
import type { Vehicle } from "@/lib/vehicle-data"
import { toast } from "sonner"

interface VehicleFormDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  vehicleId: string | null
}

export const VehicleFormContext = React.createContext<{
  formData: Partial<Vehicle>
  updateFormData: (data: Partial<Vehicle>) => void
}>({
  formData: {},
  updateFormData: () => {},
})

type FieldType = "string" | "number" | "array"

const REQUIRED_FIELDS: Array<{ key: keyof Vehicle; label: string; type: FieldType }> = [
  { key: "model", label: "Nome do carro", type: "string" },
]

const isFieldFilled = (value: unknown, type: FieldType) => {
  if (type === "string") {
    return typeof value === "string" && value.trim().length > 0
  }
  if (type === "number") {
    return typeof value === "number" && !Number.isNaN(value)
  }
  if (type === "array") {
    return Array.isArray(value) && value.length > 0
  }
  return Boolean(value)
}

export function useVehicleForm() {
  const context = useContext(VehicleFormContext)
  if (!context) {
    throw new Error("useVehicleForm must be used within VehicleFormDrawer")
  }
  return context
}

export function VehicleFormDrawer({ open, onOpenChange, vehicleId }: VehicleFormDrawerProps) {
  const [activeTab, setActiveTab] = useState("basic")
  const [formData, setFormData] = useState<Partial<Vehicle>>({})

  const createVehicle = useCreateVehicle()
  const updateVehicle = useUpdateVehicle()

  const { data: fetchedVehicle } = useVehicle(vehicleId ?? undefined)

  useEffect(() => {
    if (!open) {
      return
    }

    if (vehicleId) {
      if (fetchedVehicle) {
        setFormData(fetchedVehicle)
      } else {
        setFormData({})
      }
      return
    }

    setFormData({})
  }, [vehicleId, fetchedVehicle, open])

  const updateFormData = (data: Partial<Vehicle>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const validateFormData = () => {
    const missingFields = !vehicleId
      ? REQUIRED_FIELDS.filter(({ key, type }) => !isFieldFilled(formData[key], type))
      : []

    if (formData.status === "vendido") {
      if (!isFieldFilled(formData.soldPrice, "number")) {
        missingFields.push({ key: "soldPrice", label: "Valor Final de Venda", type: "number" })
      }
      if (!formData.soldDate) {
        missingFields.push({ key: "soldDate", label: "Data da Venda", type: "string" })
      }
    }

    if (missingFields.length > 0) {
      toast.error(`Preencha os campos obrigatórios: ${missingFields.map((field) => field.label).join(", ")}`)
      return false
    }

    return true
  }

  const handleSave = () => {
    console.log("[v0] Saving vehicle data:", formData)

    if (!validateFormData()) {
      return
    }

    if (vehicleId) {
      const cleanData = Object.fromEntries(Object.entries(formData).filter(([_, v]) => v !== undefined))
      updateVehicle.mutate({ id: vehicleId, ...cleanData } as Vehicle & { id: string })
    } else {
      createVehicle.mutate(formData as Omit<Vehicle, "id">)
    }
    onOpenChange(false)
  }

  return (
    <VehicleFormContext.Provider value={{ formData, updateFormData }}>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side="right" className="w-full sm:max-w-3xl bg-[#1A1A1A] border-[#2C3E50] p-0 flex flex-col">
          <SheetHeader className="px-6 py-4 border-b border-[#2C3E50]">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-[#F5F1E8] text-xl">
                {vehicleId ? "Editar Veículo" : "Adicionar Novo Veículo"}
              </SheetTitle>
              <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} className="text-[#9CA3AF]">
                <X className="h-5 w-5" />
              </Button>
            </div>
          </SheetHeader>

          <ScrollArea className="flex-1">
            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-[#2C3E50]/50">
                  <TabsTrigger
                    value="basic"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Básico
                  </TabsTrigger>
                  <TabsTrigger
                    value="images"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Imagens
                  </TabsTrigger>
                  <TabsTrigger
                    value="sales"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Vendas
                  </TabsTrigger>
                  <TabsTrigger
                    value="specs"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Especificações
                  </TabsTrigger>
                  <TabsTrigger
                    value="financing"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Financiamento
                  </TabsTrigger>
                  <TabsTrigger
                    value="contact"
                    className="text-xs data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#1A1A1A]"
                  >
                    Contato
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="basic" className="space-y-4">
                  <VehicleBasicInfo />
                </TabsContent>

                <TabsContent value="images" className="space-y-4">
                  <VehicleImages />
                </TabsContent>

                <TabsContent value="sales" className="space-y-4">
                  <VehicleSalesInfo />
                </TabsContent>

                <TabsContent value="specs" className="space-y-4">
                  <VehicleSpecs />
                </TabsContent>

                <TabsContent value="financing" className="space-y-4">
                  <VehicleFinancing />
                </TabsContent>

                <TabsContent value="contact" className="space-y-4">
                  <VehicleContact />
                </TabsContent>
              </Tabs>
            </div>
          </ScrollArea>

          <div className="px-6 py-4 border-t border-[#2C3E50] flex items-center justify-end gap-3">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="border-[#2C3E50] text-[#F5F1E8]">
              Cancelar
            </Button>
            <Button onClick={handleSave} className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1A1A1A]">
              <Save className="h-4 w-4 mr-2" />
              {vehicleId ? "Salvar Alterações" : "Criar Veículo"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </VehicleFormContext.Provider>
  )
}
