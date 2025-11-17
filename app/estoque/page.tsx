"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { useVehicles } from "@/lib/hooks/use-vehicles"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Calendar, Gauge, Fuel, MapPin } from "lucide-react"
import Link from "next/link"
import { VehicleCardFavorite } from "@/components/vehicle-card-favorite"
import { UserAuthDialog } from "@/components/user-auth-dialog"

export default function EstoquePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [brandFilter, setBrandFilter] = useState("all")
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false)

  const { data: vehicles = [], isLoading } = useVehicles({
    status: statusFilter !== "all" ? statusFilter : undefined,
    brand: brandFilter !== "all" ? brandFilter : undefined,
    search: searchTerm,
  })

  const statusColors = {
    disponivel: "bg-[#D4AF37] text-[#1A1A1A]",
    reservado: "bg-amber-500 text-white",
    vendido: "bg-red-500 text-white",
  }

  const statusLabels = {
    disponivel: "Disponível",
    reservado: "Reservado",
    vendido: "Vendido",
  }

  return (
    <>
      <div className="min-h-screen bg-[#1A1A1A]">
        <Header />

        <main className="container mx-auto px-4 pt-28 pb-16">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#F5F1E8] mb-2">Estoque Completo</h1>
            <p className="text-[#9CA3AF]">Explore todos os veículos disponíveis em nosso showroom</p>
          </div>

          {/* Filters */}
          <Card className="bg-[#2C3E50]/30 backdrop-blur-xl border-[#2C3E50]/50 p-6 mb-8">
            <div className="grid gap-4 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5F1E8]/40" />
                  <Input
                    placeholder="Buscar por marca, modelo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8] placeholder:text-[#F5F1E8]/40"
                  />
                </div>
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
                  <SelectItem value="all">Todos os Status</SelectItem>
                  <SelectItem value="disponivel">Disponível</SelectItem>
                  <SelectItem value="reservado">Reservado</SelectItem>
                  <SelectItem value="vendido">Vendido</SelectItem>
                </SelectContent>
              </Select>

              <Select value={brandFilter} onValueChange={setBrandFilter}>
                <SelectTrigger className="bg-[#1A1A1A]/50 border-[#2C3E50] text-[#F5F1E8]">
                  <SelectValue placeholder="Marca" />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
                  <SelectItem value="all">Todas as Marcas</SelectItem>
                  <SelectItem value="Aston Martin">Aston Martin</SelectItem>
                  <SelectItem value="Ferrari">Ferrari</SelectItem>
                  <SelectItem value="Lamborghini">Lamborghini</SelectItem>
                  <SelectItem value="Porsche">Porsche</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-[#9CA3AF]">
              {isLoading
                ? "Carregando..."
                : `${vehicles.length} veículo${vehicles.length !== 1 ? "s" : ""} encontrado${vehicles.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          {/* Vehicle List */}
          <div className="space-y-4">
            {isLoading ? (
              [...Array(3)].map((_, i) => (
                <Card key={i} className="bg-[#2C3E50]/30 backdrop-blur-xl border-[#2C3E50]/50 p-6 animate-pulse">
                  <div className="h-32" />
                </Card>
              ))
            ) : vehicles.length === 0 ? (
              <Card className="bg-[#2C3E50]/30 backdrop-blur-xl border-[#2C3E50]/50 p-12 text-center">
                <p className="text-[#9CA3AF] text-lg">Nenhum veículo encontrado com os filtros selecionados</p>
              </Card>
            ) : (
              vehicles.map((vehicle) => {
                const showPromo =
                  Boolean(vehicle.promotionalPrice) && vehicle.showPromotionalPrice !== false
                const mainPrice = showPromo ? vehicle.promotionalPrice : vehicle.price
                const secondaryPrice = showPromo && vehicle.price ? vehicle.price : null

                return (
                  <Link key={vehicle.id} href={`/?vehicle=${vehicle.id}`}>
                    <Card className="bg-[#2C3E50]/30 backdrop-blur-xl border-[#2C3E50]/50 hover:border-[#D4AF37]/50 transition-all cursor-pointer overflow-hidden">
                      <div className="grid md:grid-cols-[300px_1fr] gap-6">
                        {/* Image */}
                        <div className="relative h-48 md:h-full bg-[#1A1A1A]">
                          <img
                            src={vehicle.images?.[0] || "/placeholder.svg?height=300&width=400"}
                            alt={`${vehicle.brand || "Veículo"} ${vehicle.model || ""}`}
                            className="w-full h-full object-cover"
                          />
                          <Badge
                            className={`absolute top-4 left-4 ${statusColors[
                              vehicle.status as keyof typeof statusColors
                            ]}`}
                          >
                            {statusLabels[vehicle.status as keyof typeof statusLabels]}
                          </Badge>
                          <VehicleCardFavorite
                            vehicleId={vehicle.id}
                            onAuthRequired={() => setIsAuthDialogOpen(true)}
                          />
                        </div>

                        {/* Details */}
                        <div className="p-6 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-2xl font-bold text-[#F5F1E8] mb-1">
                                  {vehicle.brand || "Marca não informada"} {vehicle.model || ""}
                                </h3>
                                <p className="text-[#9CA3AF]">
                                  {vehicle.version && vehicle.version.trim().length > 0
                                    ? vehicle.version
                                    : "Versão não informada"}
                                </p>
                              </div>
                              <div className="text-right">
                                {mainPrice ? (
                                  <p className="text-3xl font-bold text-[#D4AF37]">
                                    {new Intl.NumberFormat("pt-BR", {
                                      style: "currency",
                                      currency: "BRL",
                                      minimumFractionDigits: 0,
                                    }).format(mainPrice)}
                                  </p>
                                ) : (
                                  <p className="text-lg font-semibold text-[#9CA3AF]">
                                    Valor sob consulta
                                  </p>
                                )}
                                {showPromo && secondaryPrice ? (
                                  <p className="text-sm text-[#9CA3AF] line-through">
                                    {new Intl.NumberFormat("pt-BR", {
                                      style: "currency",
                                      currency: "BRL",
                                      minimumFractionDigits: 0,
                                    }).format(secondaryPrice)}
                                  </p>
                                ) : null}
                              </div>
                            </div>

                            {/* Quick Specs */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="flex items-center gap-2 text-[#9CA3AF]">
                                <Calendar className="h-4 w-4" />
                                <span className="text-sm">
                                  {vehicle.year ?? "Ano não informado"}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-[#9CA3AF]">
                                <Gauge className="h-4 w-4" />
                                <span className="text-sm">
                                  {vehicle.mileage !== null && vehicle.mileage !== undefined
                                    ? `${vehicle.mileage.toLocaleString("pt-BR")} km`
                                    : "KM não informado"}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-[#9CA3AF]">
                                <Fuel className="h-4 w-4" />
                                <span className="text-sm">
                                  {vehicle.fuel || "Combustível não informado"}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-[#9CA3AF]">
                                <MapPin className="h-4 w-4" />
                                <span className="text-sm">
                                  {vehicle.location || "Localização não informada"}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-[#2C3E50]">
                            <Button className="bg-[#D4AF37] hover:bg-[#B8941F] text-[#1A1A1A] w-full md:w-auto">
                              Ver Detalhes
                            </Button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                )
              })
            )}
          </div>
        </main>
      </div>

      {/* Auth Dialog */}
      <UserAuthDialog open={isAuthDialogOpen} onOpenChange={setIsAuthDialogOpen} />
    </>
  )
}
