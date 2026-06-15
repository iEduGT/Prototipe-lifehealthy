import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  TrendingUp, 
  TrendingDown, 
  FileText, 
  Download, 
  BarChart3, 
  Users 
} from "lucide-react"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

export default function ProyeccionesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1E293B] tracking-tight">Proyecciones y Reportes</h1>
          <p className="text-slate-600 mt-1">Análisis estadístico de atletas, pronóstico de bajas y generación de PDFs.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="rounded-full text-slate-600 border-slate-200">
            <BarChart3 className="w-4 h-4 mr-2" /> Ver Gráficas Avanzadas
          </Button>
          <Button className="bg-[#3B6B9A] hover:bg-[#2A527A] text-white rounded-full px-6">
            <FileText className="w-4 h-4 mr-2" /> Generar Nuevo Reporte
          </Button>
        </div>
      </div>

      {/* Tarjetas de Proyecciones Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center justify-between">
              Nuevos Clientes Estimados
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">+45</div>
            <p className="text-xs text-slate-500 mt-1">Proyección para el próximo mes basada en la tendencia actual.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center justify-between">
              Tasa de Bajas Estimada
              <TrendingDown className="w-4 h-4 text-red-500" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">3.2%</div>
            <p className="text-xs text-slate-500 mt-1">Riesgo de abandono por inasistencia en la última quincena.</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm border-slate-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center justify-between">
              Crecimiento de Ingresos
              <BarChart3 className="w-4 h-4 text-[#3B6B9A]" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">+12%</div>
            <p className="text-xs text-slate-500 mt-1">Basado en la retención actual y nuevos registros sugeridos.</p>
          </CardContent>
        </Card>

      </div>

      {/* Sección Inferior: Simulador de Gráfica y Tabla de Reportes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        
        {/* Simulación de Gráfico de Barras (Usando Tailwind) */}
        <Card className="lg:col-span-1 rounded-2xl shadow-sm border-slate-100">
          <CardHeader>
            <CardTitle className="text-lg text-slate-800">Tendencia de Matrícula</CardTitle>
          </CardHeader>
          <CardContent className="flex items-end gap-2 h-48 pt-4">
            <div className="w-full bg-slate-100 rounded-t-md h-[40%] relative group hover:bg-[#3B6B9A] transition-colors"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100">Ene</span></div>
            <div className="w-full bg-slate-100 rounded-t-md h-[55%] relative group hover:bg-[#3B6B9A] transition-colors"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100">Feb</span></div>
            <div className="w-full bg-slate-100 rounded-t-md h-[50%] relative group hover:bg-[#3B6B9A] transition-colors"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100">Mar</span></div>
            <div className="w-full bg-slate-100 rounded-t-md h-[70%] relative group hover:bg-[#3B6B9A] transition-colors"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100">Abr</span></div>
            <div className="w-full bg-[#3B6B9A] rounded-t-md h-[85%] relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-[#3B6B9A]">May</span></div>
            <div className="w-full bg-emerald-400 rounded-t-md h-[100%] opacity-50 relative group"><span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-emerald-600">Jun (Est)</span></div>
          </CardContent>
        </Card>

        {/* Historial de Reportes Generados */}
        <Card className="lg:col-span-2 rounded-2xl shadow-sm border-slate-100">
          <CardHeader>
            <CardTitle className="text-lg text-slate-800">Historial de Reportes en PDF</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="font-semibold text-slate-700">Nombre del Documento</TableHead>
                  <TableHead className="font-semibold text-slate-700">Fecha</TableHead>
                  <TableHead className="font-semibold text-slate-700">Generado Por</TableHead>
                  <TableHead className="font-semibold text-slate-700 text-right">Acción</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="hover:bg-slate-50">
                  <TableCell className="font-medium text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-red-500" />
                    Cierre de Mes y Pagos - Mayo 2026
                  </TableCell>
                  <TableCell>01 Jun 2026</TableCell>
                  <TableCell>Ana Martínez (Admin)</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-[#3B6B9A] hover:text-[#2A527A] hover:bg-blue-50">
                      <Download className="w-4 h-4 mr-2" /> Descargar
                    </Button>
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-slate-50">
                  <TableCell className="font-medium text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-red-500" />
                    Proyección de Aforo (Trimestre 3)
                  </TableCell>
                  <TableCell>28 May 2026</TableCell>
                  <TableCell>Luis Torres (Superv)</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-[#3B6B9A] hover:text-[#2A527A] hover:bg-blue-50">
                      <Download className="w-4 h-4 mr-2" /> Descargar
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}