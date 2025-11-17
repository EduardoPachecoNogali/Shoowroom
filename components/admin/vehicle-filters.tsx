"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"

interface VehicleFiltersProps {
  filters: {
    search: string
    status: string
    brand: string
  }
  onFiltersChange: (filters: any) => void
}

export function VehicleFilters({ filters, onFiltersChange }: VehicleFiltersProps) {
  return (
    <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Buscar por modelo, marca, ano..."
              value={filters.search}
              onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
              className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Status Filter */}
        <Select value={filters.status} onValueChange={(value) => onFiltersChange({ ...filters, status: value })}>
          <SelectTrigger className="w-full md:w-[180px] bg-slate-800/50 border-slate-700 text-white">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent className="bg-slate-900 border-slate-800">
            <SelectItem value="all">Todos os Status</SelectItem>
            <SelectItem value="disponivel">Disponível</SelectItem>
            <SelectItem value="reservado">Reservado</SelectItem>
            <SelectItem value="vendido">Vendido</SelectItem>
          </SelectContent>
        </Select>

        {/* Brand Filter */}
        <Select value={filters.brand} onValueChange={(value) => onFiltersChange({ ...filters, brand: value })}>
          <SelectTrigger className="w-full md:w-[180px] bg-slate-800/50 border-slate-700 text-white">
            <SelectValue placeholder="Marca" />
          </SelectTrigger>
          <SelectContent className="bg-slate-900 border-slate-800">
            <SelectItem value="all">Todas as Marcas</SelectItem>
            <SelectItem value="aston-martin">Aston Martin</SelectItem>
            <SelectItem value="ferrari">Ferrari</SelectItem>
            <SelectItem value="lamborghini">Lamborghini</SelectItem>
            <SelectItem value="porsche">Porsche</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Card>
  )
}
