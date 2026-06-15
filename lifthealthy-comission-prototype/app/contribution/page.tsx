import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileText, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

export default function ContribucionPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h1 className="text-3xl font-bold text-[#1E293B] mb-8 tracking-tight">
        Control de Contribuciones
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input placeholder="Buscar por cliente o referencia..." className="pl-9 bg-slate-50 rounded-lg" />
        </div>
        <div className="space-x-3">
          <Button variant="outline" className="rounded-full text-slate-600 border-slate-200">
            <FileText className="w-4 h-4 mr-2" /> Exportar PDF
          </Button>
          <Button className="bg-[#1E293B] hover:bg-slate-800 text-white rounded-full px-6">
            Registrar Pago
          </Button>
        </div>
      </div>

      <div className="rounded-xl border overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold text-slate-700">Cliente</TableHead>
              <TableHead className="font-semibold text-slate-700">Fecha de Pago</TableHead>
              <TableHead className="font-semibold text-slate-700">Monto</TableHead>
              <TableHead className="font-semibold text-slate-700">Estado</TableHead>
              <TableHead className="font-semibold text-slate-700 text-right">Referencia</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">Carlos Rodríguez</TableCell>
              <TableCell>14 Jun 2026</TableCell>
              <TableCell>$15.00</TableCell>
              <TableCell><Badge className="bg-emerald-100 text-emerald-800 border-none">Procesado</Badge></TableCell>
              <TableCell className="text-right text-slate-500 text-sm">#REF-9982</TableCell>
            </TableRow>
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">María Gómez</TableCell>
              <TableCell>02 Jun 2026</TableCell>
              <TableCell>$15.00</TableCell>
              <TableCell><Badge className="bg-red-100 text-red-800 border-none">Pendiente</Badge></TableCell>
              <TableCell className="text-right text-slate-500 text-sm">N/A</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}