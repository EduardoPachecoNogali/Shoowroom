"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Edit, MoreVertical, Copy, Trash2, Eye, Loader2 } from "lucide-react"
import { formatPrice } from "@/lib/utils"
import { useVehicles, useDeleteVehicle } from "@/lib/hooks/use-vehicles"

interface VehicleGridProps {
  filters: {
    search: string
    status: string
    brand: string
  }
  onEdit: (vehicleId: string) => void
}

export function VehicleGrid({ filters, onEdit }: VehicleGridProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [vehicleToDelete, setVehicleToDelete] = useState<string | null>(null)

  const { data: vehicles, isLoading } = useVehicles(filters)
  const deleteMutation = useDeleteVehicle()

  const handleDelete = (vehicleId: string) => {
    setVehicleToDelete(vehicleId)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (vehicleToDelete) {
      deleteMutation.mutate(vehicleToDelete)
    }
    setDeleteDialogOpen(false)
    setVehicleToDelete(null)
  }

  const handleDuplicate = (vehicleId: string) => {
    // TODO: Implement duplicate functionality
    console.log("[v0] Duplicate vehicle:", vehicleId)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "disponivel":
        return "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20"
      case "reservado":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20"
      case "vendido":
        return "bg-[#2C3E50]/10 text-[#9CA3AF] border-[#2C3E50]/20"
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "disponivel":
        return "Disponível"
      case "reservado":
        return "Reservado"
      case "vendido":
        return "Vendido"
      default:
        return status
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-[#D4AF37]" />
      </div>
    )
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {vehicles?.map((vehicle) => {
          const showPromo =
            Boolean(vehicle.promotionalPrice) && vehicle.showPromotionalPrice !== false
          const mainPrice = showPromo ? vehicle.promotionalPrice : vehicle.price
          const secondaryPrice = showPromo && vehicle.price ? vehicle.price : null

          return (
            <Card key={vehicle.id} className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] overflow-hidden group">
            {/* Image */}
            <div className="relative aspect-video overflow-hidden bg-[#1A1A1A]">
              <img
                src={vehicle.images[0] || "/placeholder.svg?height=400&width=600"}
                alt={vehicle.model}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <Badge className={`absolute top-3 left-3 ${getStatusColor(vehicle.status)}`}>
                {getStatusLabel(vehicle.status)}
              </Badge>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-[#F5F1E8] truncate">
                    {vehicle.model || "Modelo não informado"}
                  </h3>
                  <p className="text-sm text-[#9CA3AF]">{vehicle.brand || "Marca não informada"}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-[#9CA3AF] hover:text-[#F5F1E8]">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-[#2C3E50] border-[#3E5266]">
                    <DropdownMenuItem
                      onClick={() => onEdit(vehicle.id)}
                      className="text-[#F5F1E8] focus:text-[#D4AF37]"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDuplicate(vehicle.id)}
                      className="text-[#F5F1E8] focus:text-[#D4AF37]"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Duplicar
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-[#F5F1E8] focus:text-[#D4AF37]">
                      <Eye className="h-4 w-4 mr-2" />
                      Visualizar
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-[#3E5266]" />
                    <DropdownMenuItem
                      onClick={() => handleDelete(vehicle.id)}
                      className="text-red-400 focus:text-red-300"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                {mainPrice ? (
                  <>
                    <span className="text-xl font-bold text-[#D4AF37]">{formatPrice(mainPrice)}</span>
                    {showPromo && secondaryPrice ? (
                      <span className="text-sm text-[#6B7280] line-through">{formatPrice(secondaryPrice)}</span>
                    ) : null}
                  </>
                ) : (
                  <span className="text-sm font-medium text-[#9CA3AF]">Valor sob consulta</span>
                )}
              </div>

                <div className="flex items-center gap-4 text-xs text-[#9CA3AF]">
                  <span>{vehicle.year ?? "Ano não informado"}</span>
                  <span>•</span>
                  <span>
                    {vehicle.mileage !== null && vehicle.mileage !== undefined
                      ? `${vehicle.mileage.toLocaleString("pt-BR")} km`
                      : "KM não informado"}
                  </span>
                  <span>•</span>
                  <span>{vehicle.fuel || "Combustível não informado"}</span>
                </div>
              </div>
            </div>
            </Card>
          )
        })}
      </div>

      {vehicles?.length === 0 && (
        <Card className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-12">
          <div className="text-center">
            <p className="text-[#9CA3AF]">Nenhum veículo encontrado com os filtros aplicados.</p>
          </div>
        </Card>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent className="bg-[#2C3E50] border-[#3E5266]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#F5F1E8]">Confirmar exclusão</AlertDialogTitle>
            <AlertDialogDescription className="text-[#9CA3AF]">
              Tem certeza que deseja excluir este veículo? Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#1A1A1A] text-[#F5F1E8] border-[#3E5266] hover:bg-[#2C3E50]">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-500 text-white hover:bg-red-600">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
