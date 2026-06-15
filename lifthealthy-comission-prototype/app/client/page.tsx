import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Edit2, PowerOff } from "lucide-react"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

export default function ClientesPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h1 className="text-4xl font-bold text-[#1E293B] text-center mb-8 tracking-tight">
        Gestión de Clientes
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Buscar" 
            className="pl-9 bg-slate-50 border-slate-200 rounded-lg focus-visible:ring-slate-300"
          />
        </div>
        <Button className="bg-[#1E293B] hover:bg-slate-800 text-white rounded-full px-6">
          Añadir Nuevo Cliente
        </Button>
      </div>

      <div className="rounded-xl border overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold text-slate-700">Nombre</TableHead>
              <TableHead className="font-semibold text-slate-700">Apellido</TableHead>
              <TableHead className="font-semibold text-slate-700">Cédula</TableHead>
              <TableHead className="font-semibold text-slate-700">Número de Teléfono</TableHead>
              <TableHead className="font-semibold text-slate-700 text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Ejemplo de fila normal */}
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">Juan</TableCell>
              <TableCell>Pérez</TableCell>
              <TableCell>12.345.678</TableCell>
              <TableCell>0412-1234567</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" className="text-slate-600 rounded-full border-slate-200">
                  <Edit2 className="w-3 h-3 mr-2" /> Modificar
                </Button>
                <Button variant="outline" size="sm" className="text-red-500 rounded-full border-red-100 bg-red-50/50 hover:bg-red-100">
                  <PowerOff className="w-3 h-3 mr-2" /> Inhabilitar
                </Button>
              </TableCell>
            </TableRow>

            {/* Ejemplo de fila seleccionada/enfocada (Mania Marico en tu diseño) */}
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">Mania Marico</TableCell>
              <TableCell>Pérez</TableCell>
              <TableCell>12.345.678</TableCell>
              <TableCell>0412-1234567</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" className="text-slate-600 rounded-full border-slate-200 bg-white">
                  <Edit2 className="w-3 h-3 mr-2" /> Modificar
                </Button>
                <Button variant="outline" size="sm" className="text-red-500 rounded-full border-red-100 bg-white hover:bg-red-50">
                  <PowerOff className="w-3 h-3 mr-2" /> Inhabilitar
                </Button>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>

      {/* Paginación */}
      <div className="flex items-center justify-between mt-6 text-sm text-slate-500">
        <p>Mostrando 1-10 de 150 clientes</p>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">&lt;</Button>
          <Button variant="default" size="icon" className="h-8 w-8 bg-[#3B6B9A] text-white rounded-md">1</Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">2</Button>
          <span className="px-2">...</span>
          <Button variant="ghost" size="icon" className="h-8 w-8">&gt;</Button>
        </div>
      </div>
    </div>
  )
}