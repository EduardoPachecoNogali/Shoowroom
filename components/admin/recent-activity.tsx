import { Card } from "@/components/ui/card"
import { CheckCircle, Clock, Edit, Plus } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "create",
    message: "Novo veículo adicionado",
    vehicle: "Aston Martin DB12",
    time: "Há 2 horas",
    icon: Plus,
    color: "text-emerald-500",
  },
  {
    id: 2,
    type: "update",
    message: "Veículo atualizado",
    vehicle: "Aston Martin DBX707",
    time: "Há 5 horas",
    icon: Edit,
    color: "text-blue-500",
  },
  {
    id: 3,
    type: "status",
    message: "Status alterado para Reservado",
    vehicle: "Aston Martin Vantage",
    time: "Há 1 dia",
    icon: Clock,
    color: "text-amber-500",
  },
  {
    id: 4,
    type: "sold",
    message: "Veículo vendido",
    vehicle: "Aston Martin DB11",
    time: "Há 2 dias",
    icon: CheckCircle,
    color: "text-teal-500",
  },
]

export function RecentActivity() {
  return (
    <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Atividade Recente</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4">
            <div className={`${activity.color} bg-slate-800 p-2 rounded-lg`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">{activity.message}</p>
              <p className="text-sm text-slate-400 truncate">{activity.vehicle}</p>
              <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
