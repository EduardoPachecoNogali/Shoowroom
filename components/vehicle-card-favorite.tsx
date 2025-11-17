"use client"

import type React from "react"

import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUser } from "@/lib/hooks/use-auth"
import { useIsFavorite, useToggleFavorite } from "@/lib/hooks/use-favorites"

interface VehicleCardFavoriteProps {
  vehicleId: string
  onAuthRequired: () => void
}

export function VehicleCardFavorite({ vehicleId, onAuthRequired }: VehicleCardFavoriteProps) {
  const { data: user } = useUser()
  const isFavorited = useIsFavorite(vehicleId)
  const toggleFavorite = useToggleFavorite()

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      onAuthRequired()
      return
    }

    toggleFavorite.mutate({ vehicleId, isFavorited })
  }

  return (
    <Button
      size="icon"
      variant="ghost"
      className="absolute top-3 right-3 bg-[#1A1A1A]/80 hover:bg-[#1A1A1A] text-[#F5F1E8] hover:text-[#D4AF37] z-10"
      onClick={handleToggle}
    >
      <Heart className={`h-5 w-5 ${isFavorited ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
    </Button>
  )
}
