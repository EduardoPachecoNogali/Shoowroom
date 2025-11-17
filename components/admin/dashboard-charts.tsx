"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import type { PieLabelRenderProps } from "recharts"
import { useVehicles } from "@/lib/hooks/use-vehicles"
import { useMemo, useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export function DashboardCharts() {
  const { data: vehicles = [], isLoading } = useVehicles()
  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth()

  const [selectedYear, setSelectedYear] = useState(currentYear.toString())
  const [selectedMonth, setSelectedMonth] = useState<string>("all")

  // Generate year options (current year and 2 years back)
  const yearOptions = useMemo(() => {
    return [currentYear, currentYear - 1, currentYear - 2].map((y) => y.toString())
  }, [currentYear])

  const monthOptions = [
    { value: "all", label: "Todos os meses" },
    { value: "0", label: "Janeiro" },
    { value: "1", label: "Fevereiro" },
    { value: "2", label: "Março" },
    { value: "3", label: "Abril" },
    { value: "4", label: "Maio" },
    { value: "5", label: "Junho" },
    { value: "6", label: "Julho" },
    { value: "7", label: "Agosto" },
    { value: "8", label: "Setembro" },
    { value: "9", label: "Outubro" },
    { value: "10", label: "Novembro" },
    { value: "11", label: "Dezembro" },
  ]

  // Calculate sales by month from real data with filters
  const salesData = useMemo(() => {
    const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
    const year = Number.parseInt(selectedYear)

    // Initialize all months with 0 sales
    const monthlySales = monthNames.map((month, index) => ({
      month,
      vendas: 0,
      lucro: 0,
    }))

    // Count sold vehicles by month and calculate profit
    vehicles
      .filter((v) => v.status === "vendido" && v.soldDate)
      .forEach((v) => {
        const soldDate = new Date(v.soldDate!)
        if (soldDate.getFullYear() === year) {
          const monthIndex = soldDate.getMonth()
          const soldPrice = v.soldPrice || v.price || 0
          const costPrice = v.costPrice || 0
          const profit = soldPrice - costPrice

          monthlySales[monthIndex].vendas += 1
          monthlySales[monthIndex].lucro += profit
        }
      })

    // If specific month selected, return only that month
    if (selectedMonth !== "all") {
      const monthIndex = Number.parseInt(selectedMonth)
      return [monthlySales[monthIndex]]
    }

    // Return last 6 months if "all" is selected
    const last6Months = []
    for (let i = 5; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12
      last6Months.push(monthlySales[monthIndex])
    }

    return last6Months
  }, [vehicles, selectedYear, selectedMonth, currentMonth])

  // Calculate status distribution from real data
  const statusData = useMemo(() => {
    const disponivel = vehicles.filter((v) => v.status === "disponivel").length
    const reservado = vehicles.filter((v) => v.status === "reservado").length
    const vendido = vehicles.filter((v) => v.status === "vendido").length

    return [
      { name: "Disponível", value: disponivel, color: "#D4AF37" },
      { name: "Reservado", value: reservado, color: "#f59e0b" },
      { name: "Vendido", value: vendido, color: "#10b981" },
    ].filter((item) => item.value > 0)
  }, [vehicles])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6 animate-pulse">
          <div className="h-[300px]" />
        </Card>
        <Card className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6 animate-pulse">
          <div className="h-[300px]" />
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Sales Chart with Filters */}
      <Card className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#F5F1E8]">Vendas e Lucro por Mês</h3>

          <div className="flex gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-[#9CA3AF]">Ano</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-[100px] bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
                  {yearOptions.map((year) => (
                    <SelectItem key={year} value={year} className="text-[#F5F1E8]">
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-[#9CA3AF]">Mês</Label>
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-[150px] bg-[#1A1A1A] border-[#2C3E50] text-[#F5F1E8]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#2C3E50]">
                  {monthOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="text-[#F5F1E8]">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#3E5266" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1A1A1A",
                border: "1px solid #2C3E50",
                borderRadius: "8px",
                color: "#F5F1E8",
              }}
              formatter={(value: number, name: string) => {
                if (name === "lucro") {
                  return [
                    new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                      minimumFractionDigits: 0,
                    }).format(value),
                    "Lucro",
                  ]
                }
                return [value, "Vendas"]
              }}
            />
            <Bar dataKey="vendas" fill="#D4AF37" radius={[8, 8, 0, 0]} />
            <Bar dataKey="lucro" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Status Distribution */}
      <Card className="bg-[#2C3E50]/50 backdrop-blur-xl border-[#3E5266] p-6">
        <h3 className="text-lg font-semibold text-[#F5F1E8] mb-4">Distribuição por Status</h3>
        {statusData.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }: PieLabelRenderProps) => {
                  const pct = typeof percent === "number" ? percent * 100 : 0
                  return `${name} ${pct.toFixed(0)}%`
                }}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #2C3E50",
                  borderRadius: "8px",
                  color: "#F5F1E8",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[250px] flex items-center justify-center text-[#9CA3AF]">
            Nenhum veículo cadastrado ainda
          </div>
        )}
      </Card>
    </div>
  )
}
