"use client"

import { Card } from "@/components/ui/card"
import { Car, CheckCircle, Clock, TrendingUp } from "lucide-react"
import { useVehicles } from "@/lib/hooks/use-vehicles"
import { useMemo } from "react"

export function DashboardStats() {
  const { data: vehicles = [], isLoading } = useVehicles()

  const stats = useMemo(() => {
    const total = vehicles.length
    const disponivel = vehicles.filter((v) => v.status === "disponivel").length
    const reservado = vehicles.filter((v) => v.status === "reservado").length
    const vendidos = vehicles.filter((v) => v.status === "vendido")
    const vendidosCount = vendidos.length

    const totalLucro = vendidos.reduce((sum, v) => {
      const soldPrice = v.soldPrice || v.price || 0
      const costPrice = v.costPrice || 0
      return sum + (soldPrice - costPrice)
    }, 0)

    const totalLucroFormatted = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(totalLucro)

    return [
      {
        name: "Total de Veículos",
        value: total.toString(),
        change: `${disponivel} disponíveis`,
        icon: Car,
        color: "text-[#D4AF37]",
        bgColor: "bg-[#D4AF37]/10",
      },
      {
        name: "Disponíveis",
        value: disponivel.toString(),
        change: total > 0 ? `${((disponivel / total) * 100).toFixed(1)}% do estoque` : "0% do estoque",
        icon: CheckCircle,
        color: "text-[#D4AF37]",
        bgColor: "bg-[#D4AF37]/10",
      },
      {
        name: "Reservados",
        value: reservado.toString(),
        change: total > 0 ? `${((reservado / total) * 100).toFixed(1)}% do estoque` : "0% do estoque",
        icon: Clock,
        color: "text-amber-500",
        bgColor: "bg-amber-500/10",
      },
      {
        name: "Lucro Bruto",
        value: vendidosCount.toString(),
        change: totalLucroFormatted,
        icon: TrendingUp,
        color: "text-emerald-500",
        bgColor: "bg-emerald-500/10",
      },
    ]
  }, [vehicles])

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6 animate-pulse">
            <div className="h-20" />
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-[#9CA3AF]">{stat.name}</p>
              <p className="text-3xl font-bold text-[#F5F1E8] mt-2">{stat.value}</p>
              <p className="text-xs text-[#6B7280] mt-1">{stat.change}</p>
            </div>
            <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
