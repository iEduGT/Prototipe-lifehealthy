import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Settings2, Users, Lock, Sparkles } from "lucide-react"

export default function HorariosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#1E293B] tracking-tight">Gestión de Horario y Aforo</h1>
        <p className="text-slate-600 mt-1">Administre bloques, valide pagos y optimice el flujo de atletas en una sola vista.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Tarjeta 1: Configurador de Bloques */}
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
              <Settings2 className="w-5 h-5 text-[#3B6B9A]" /> Configurador de Bloques
            </CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead className="text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="text-left pb-2">Franja Horaria</th>
                  <th className="text-left pb-2">Capacidad Máxima</th>
                  <th className="text-left pb-2">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <tr>
                  <td className="py-3 text-slate-700">07:00 - 08:00</td>
                  <td className="py-3 text-slate-600">25 Atletas</td>
                  <td className="py-3"><Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none">Activo</Badge></td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-700">09:00 - 10:00</td>
                  <td className="py-3 text-slate-600">20 Atletas</td>
                  <td className="py-3"><Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none">Especial</Badge></td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Tarjeta 2: Concurrencia en Tiempo Real */}
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
              <Users className="w-5 h-5 text-[#3B6B9A]" /> Concurrencia en Tiempo Real
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-700">Bloque 07:00 (Mañana)</span>
                <span className="font-semibold text-slate-900">25/25 [BLOQUEADO]</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 w-full rounded-full"></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-700">Bloque 08:00 (Mañana)</span>
                <span className="font-semibold text-slate-900">12/25 [DISPONIBLE]</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-[#3B6B9A] w-[48%] rounded-full"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tarjeta 3: Validación de Pagos */}
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
              <Lock className="w-5 h-5 text-[#3B6B9A]" /> Validación de Pagos (Liberación Automática)
            </CardTitle>
          </CardHeader>
          <CardContent>
             <table className="w-full text-sm">
              <thead className="text-slate-500 font-medium border-b border-slate-100">
                <tr>
                  <th className="text-left pb-2">Usuario</th>
                  <th className="text-left pb-2">Mensualidad</th>
                  <th className="text-left pb-2">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <tr>
                  <td className="py-3 text-slate-700">Ana López</td>
                  <td className="py-3"><Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-none">Vencida (05/06)</Badge></td>
                  <td className="py-3 text-red-600 font-medium">Plaza Liberada</td>
                </tr>
                <tr>
                  <td className="py-3 text-slate-700">Marcos Díaz</td>
                  <td className="py-3"><Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-none">Solvente</Badge></td>
                  <td className="py-3 text-slate-600">Mantener Cupo</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Tarjeta 4: Sugerencia Horarios Valle */}
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-slate-800">
              <Sparkles className="w-5 h-5 text-[#3B6B9A]" /> Sugerencia de Horarios Valle
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 mb-4">Para nuevos registros, sugerimos los siguientes bloques con baja saturación:</p>
            <div className="flex gap-3">
              {/* Cajas de Horarios */}
              <div className="flex-1 border border-slate-200 rounded-xl p-3 text-center">
                <p className="text-sm text-slate-600">10:00 - 11:00</p>
                <p className="font-semibold text-slate-900 mt-1">30% Ocup.</p>
              </div>
              <div className="flex-1 border border-slate-200 rounded-xl p-3 text-center">
                <p className="text-sm text-slate-600">14:00 - 15:00</p>
                <p className="font-semibold text-slate-900 mt-1">15% Ocup.</p>
              </div>
              <div className="flex-1 border border-slate-200 rounded-xl p-3 text-center">
                <p className="text-sm text-slate-600">21:00 - 22:00</p>
                <p className="font-semibold text-slate-900 mt-1">10% Ocup.</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}