"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useFavorites } from "@/lib/hooks/use-favorites"
import { useVehicles } from "@/lib/hooks/use-vehicles"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, ExternalLink } from "lucide-react"
import { useToggleFavorite } from "@/lib/hooks/use-favorites"
import Link from "next/link"
import Image from "next/image"

interface FavoritesDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FavoritesDialog({ open, onOpenChange }: FavoritesDialogProps) {
  const { data: favorites = [] } = useFavorites()
  const { data: vehicles = [] } = useVehicles()
  const toggleFavorite = useToggleFavorite()

  const favoriteVehicles = vehicles.filter((v) => favorites.some((f) => f.vehicle_id === v.id))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#1A1A1A] border-[#2C3E50] max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#F5F1E8] flex items-center gap-2">
            <Heart className="h-5 w-5 text-[#D4AF37]" />
            Meus Favoritos ({favoriteVehicles.length})
          </DialogTitle>
        </DialogHeader>

        {favoriteVehicles.length === 0 ? (
          <div className="py-12 text-center">
            <Heart className="h-16 w-16 text-[#2C3E50] mx-auto mb-4" />
            <p className="text-[#9CA3AF] text-lg">Você ainda não tem favoritos</p>
            <p className="text-[#6B7280] text-sm mt-2">Clique no coração nos veículos para adicioná-los aqui</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {favoriteVehicles.map((vehicle) => {
              const showPromo =
                Boolean(vehicle.promotionalPrice) && vehicle.showPromotionalPrice !== false
              const mainPrice = showPromo ? vehicle.promotionalPrice : vehicle.price
              const secondaryPrice = showPromo && vehicle.price ? vehicle.price : null

              return (
                <Card key={vehicle.id} className="bg-[#2C3E50]/30 border-[#3E5266] overflow-hidden group">
                  <div className="relative h-48">
                    <Image
                      src={vehicle.images[0] || "/placeholder.svg?height=200&width=400"}
                      alt={`${vehicle.brand || "Veículo"} ${vehicle.model || ""}`}
                      fill
                      className="object-cover"
                    />
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-2 right-2 bg-[#1A1A1A]/80 hover:bg-[#1A1A1A] text-[#D4AF37]"
                      onClick={() => toggleFavorite.mutate({ vehicleId: vehicle.id, isFavorited: true })}
                    >
                      <Heart className="h-5 w-5 fill-current" />
                    </Button>
                  </div>
                  <div className="p-4">
                    <h3 className="text-[#F5F1E8] font-semibold text-lg mb-1">
                      {vehicle.brand || "Marca não informada"} {vehicle.model || ""}
                    </h3>
                    <p className="text-[#9CA3AF] text-sm mb-3">
                      {vehicle.version && vehicle.version.trim().length > 0
                        ? vehicle.version
                        : "Versão não informada"}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        {mainPrice ? (
                          <p className="text-[#D4AF37] font-bold text-xl">
                            {new Intl.NumberFormat("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                              minimumFractionDigits: 0,
                            }).format(mainPrice)}
                          </p>
                        ) : (
                          <p className="text-sm text-[#9CA3AF]">Valor sob consulta</p>
                        )}
                        {showPromo && secondaryPrice ? (
                          <p className="text-[#6B7280] text-sm line-through">
                            {new Intl.NumberFormat("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                              minimumFractionDigits: 0,
                            }).format(secondaryPrice)}
                          </p>
                        ) : null}
                      </div>
                      <Link href={`/?vehicle=${vehicle.id}`}>
                        <Button size="sm" className="bg-[#D4AF37] hover:bg-[#C19B2F] text-[#1A1A1A]">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
