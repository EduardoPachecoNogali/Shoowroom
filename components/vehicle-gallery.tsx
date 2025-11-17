"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Vehicle } from "@/lib/vehicle-data"
import { cn } from "@/lib/utils"
import { VehicleCardFavorite } from "@/components/vehicle-card-favorite"

interface VehicleGalleryProps {
  vehicle: Vehicle
  onPrevious: () => void
  onNext: () => void
  currentIndex: number
  totalVehicles: number
  onAuthRequired: () => void
}

export function VehicleGallery({
  vehicle,
  onPrevious,
  onNext,
  currentIndex,
  totalVehicles,
  onAuthRequired,
}: VehicleGalleryProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  return (
    <div className="relative h-[70vh] min-h-[600px] bg-[#1A1A1A]">
      {/* Main Image */}
      <div className="relative h-full w-full overflow-hidden flex items-center justify-center p-8">
        <img
          src={vehicle.images[currentImageIndex] || "/placeholder.svg"}
          alt={`${vehicle.brand || "Veículo"} ${vehicle.model || ""}`}
          className="max-h-full max-w-full object-contain transition-opacity duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/20 to-transparent pointer-events-none" />
      </div>

      {/* Vehicle Navigation */}
      <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 flex items-center justify-between pointer-events-none">
        <Button
          onClick={onPrevious}
          size="icon"
          className="pointer-events-auto h-12 w-12 rounded-full bg-[#2C3E50]/80 backdrop-blur-md border border-[#D4AF37]/20 hover:bg-[#2C3E50] text-[#F5F1E8]"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>

        <Button
          onClick={onNext}
          size="icon"
          className="pointer-events-auto h-12 w-12 rounded-full bg-[#2C3E50]/80 backdrop-blur-md border border-[#D4AF37]/20 hover:bg-[#2C3E50] text-[#F5F1E8]"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Vehicle Counter */}
      <div className="absolute top-8 right-8 px-4 py-2 rounded-full bg-[#2C3E50]/80 backdrop-blur-md border border-[#D4AF37]/20">
        <span className="text-[#F5F1E8] text-sm font-medium">
          {currentIndex + 1} / {totalVehicles}
        </span>
      </div>

      <div className="absolute top-8 right-32">
        <VehicleCardFavorite vehicleId={vehicle.id} onAuthRequired={onAuthRequired} />
      </div>

      {/* Image Thumbnails */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {vehicle.images.map((image, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={cn(
              "h-16 w-24 rounded-lg overflow-hidden border-2 transition-all",
              currentImageIndex === index
                ? "border-[#D4AF37] scale-110"
                : "border-[#2C3E50]/50 hover:border-[#D4AF37]/40",
            )}
          >
            <img
              src={image || "/placeholder.svg"}
              alt={`Thumbnail ${index + 1}`}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
