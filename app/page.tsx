"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { VehicleGallery } from "@/components/vehicle-gallery"
import { VehicleDetails } from "@/components/vehicle-details"
import { VehicleActions } from "@/components/vehicle-actions"
import { FinancingModal } from "@/components/financing-modal"
import { TestDriveModal } from "@/components/test-drive-modal"
import { UserAuthDialog } from "@/components/user-auth-dialog"
import { useVehicles } from "@/lib/hooks/use-vehicles"
import { Loader2 } from "lucide-react"

export default function ShowroomPage() {
  const [currentVehicleIndex, setCurrentVehicleIndex] = useState(0)
  const [isFinancingModalOpen, setIsFinancingModalOpen] = useState(false)
  const [isTestDriveModalOpen, setIsTestDriveModalOpen] = useState(false)
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)

  const { data: vehicles, isLoading, error } = useVehicles({ status: "disponivel" })

  const handlePrevious = () => {
    if (!vehicles) return
    setCurrentVehicleIndex((prev) => (prev === 0 ? vehicles.length - 1 : prev - 1))
  }

  const handleNext = () => {
    if (!vehicles) return
    setCurrentVehicleIndex((prev) => (prev === vehicles.length - 1 ? 0 : prev + 1))
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#D4AF37] mx-auto mb-4" />
          <p className="text-[#F5F1E8]">Carregando veículos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-2">Erro ao carregar veículos</p>
          <p className="text-[#F5F1E8] text-sm">Por favor, tente novamente mais tarde</p>
        </div>
      </div>
    )
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="min-h-screen bg-[#1A1A1A]">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <p className="text-[#F5F1E8] text-xl">Nenhum veículo disponível no momento</p>
            <p className="text-[#9CA3AF] mt-2">Volte em breve para ver nosso catálogo</p>
          </div>
        </div>
      </div>
    )
  }

  const currentVehicle = vehicles[currentVehicleIndex]

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Header />

      <main className="pt-20">
        <VehicleGallery
          vehicle={currentVehicle}
          onPrevious={handlePrevious}
          onNext={handleNext}
          currentIndex={currentVehicleIndex}
          totalVehicles={vehicles.length}
          onAuthRequired={() => setIsAuthDialogOpen(true)}
        />

        <div className="container mx-auto px-4 py-12 max-w-7xl">
          <VehicleDetails vehicle={currentVehicle} />

          <VehicleActions
            vehicle={currentVehicle}
            onFinancing={() => setIsFinancingModalOpen(true)}
            onTestDrive={() => setIsTestDriveModalOpen(true)}
          />
        </div>
      </main>

      <FinancingModal
        isOpen={isFinancingModalOpen}
        onClose={() => setIsFinancingModalOpen(false)}
        vehicle={currentVehicle}
      />

      <TestDriveModal
        isOpen={isTestDriveModalOpen}
        onClose={() => setIsTestDriveModalOpen(false)}
        vehicle={currentVehicle}
      />

      <UserAuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </div>
  )
}
