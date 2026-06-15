import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, DollarSign, Activity, CalendarCheck } from "lucide-react"

export default function InicioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#1E293B] tracking-tight">Inicio</h1>
        <p className="text-slate-600 mt-1">Resumen general del estado del polideportivo.</p>
      </div>

      {/* Tarjetas de Métricas (Kpi Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Clientes Activos</CardTitle>
            <Users className="w-4 h-4 text-[#3B6B9A]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">1,245</div>
            <p className="text-xs text-emerald-600 mt-1">+12 registrados hoy</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Ingresos del Mes</CardTitle>
            <DollarSign className="w-4 h-4 text-[#3B6B9A]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">$3,450.00</div>
            <p className="text-xs text-emerald-600 mt-1">+15% respecto al mes anterior</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Aforo Actual</CardTitle>
            <Activity className="w-4 h-4 text-[#3B6B9A]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">42 / 75</div>
            <p className="text-xs text-slate-500 mt-1">Capacidad al 56%</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Bloques Llenos</CardTitle>
            <CalendarCheck className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">3</div>
            <p className="text-xs text-amber-600 mt-1">Horarios pico de la tarde</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}