"use client"

import { useState } from "react"
import { VehicleGrid } from "@/components/admin/vehicle-grid"
import { VehicleFilters } from "@/components/admin/vehicle-filters"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { VehicleFormDrawer } from "@/components/admin/vehicle-form-drawer"
import { SupabaseStatusBanner } from "@/components/admin/supabase-status-banner"

export default function VehiclesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    brand: "all",
  })

  const handleEdit = (vehicleId: string) => {
    setSelectedVehicle(vehicleId)
    setIsFormOpen(true)
  }

  const handleCreate = () => {
    setSelectedVehicle(null)
    setIsFormOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Supabase Status Banner */}
      <SupabaseStatusBanner />

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#F5F1E8]">Gerenciar Veículos</h1>
          <p className="text-[#9CA3AF] mt-1">Adicione, edite ou remova veículos do catálogo</p>
        </div>
        <Button onClick={handleCreate} className="bg-[#D4AF37] hover:bg-[#C9A961] text-[#1A1A1A] font-semibold">
          <Plus className="h-4 w-4 mr-2" />
          Adicionar Veículo
        </Button>
      </div>

      {/* Filters */}
      <VehicleFilters filters={filters} onFiltersChange={setFilters} />

      {/* Vehicle Grid */}
      <VehicleGrid filters={filters} onEdit={handleEdit} />

      {/* Form Drawer */}
      <VehicleFormDrawer open={isFormOpen} onOpenChange={setIsFormOpen} vehicleId={selectedVehicle} />
    </div>
  )
}
