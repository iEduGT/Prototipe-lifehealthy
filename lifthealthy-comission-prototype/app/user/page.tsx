import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ShieldAlert, Key, Edit2, PowerOff } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"

export default function UsuariosPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h1 className="text-3xl font-bold text-[#1E293B] mb-8 tracking-tight">
        Gestión de Usuarios del Sistema
      </h1>

      <div className="flex justify-between items-center mb-6">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input placeholder="Buscar usuario..." className="pl-9 bg-slate-50 rounded-lg" />
        </div>
        <Button className="bg-[#3B6B9A] hover:bg-[#2A527A] text-white rounded-full px-6">
          Registrar Personal
        </Button>
      </div>

      <div className="rounded-xl border overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold text-slate-700">Nombre</TableHead>
              <TableHead className="font-semibold text-slate-700">Correo</TableHead>
              <TableHead className="font-semibold text-slate-700">Rol</TableHead>
              <TableHead className="font-semibold text-slate-700 text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">Ana Martínez</TableCell>
              <TableCell>ana.admin@sistema.com</TableCell>
              <TableCell><Badge className="bg-purple-100 text-purple-800 border-none">Administrador</Badge></TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" className="text-slate-600 rounded-full border-slate-200 bg-white">
                  <Edit2 className="w-3 h-3 mr-2" /> Modificar
                </Button>
                <Button variant="outline" size="sm" className="text-red-500 rounded-full border-red-100 bg-white hover:bg-red-50">
                  <PowerOff className="w-3 h-3 mr-2" /> Inhabilitar
                </Button>
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-slate-50">
              <TableCell className="font-medium text-slate-900">Luis Torres</TableCell>
              <TableCell>luis.super@sistema.com</TableCell>
              <TableCell><Badge className="bg-blue-100 text-blue-800 border-none">Supervisor</Badge></TableCell>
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
    </div>
  )
}