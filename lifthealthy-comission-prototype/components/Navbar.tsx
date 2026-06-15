import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HeartPulse } from "lucide-react" // Ícono simulando el de tu logo

export default function Navbar() {
  return (
    <div> {/* Fondo celeste suave de tu Figma */}
      <nav className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2 font-bold text-xl text-slate-900 tracking-tight">
          <HeartPulse className="h-6 w-6 text-slate-700" />
          LIFTHEALTY
        </div>
        
        {/* Enlaces de Navegación */}
        <div className="hidden md:flex space-x-6 text-sm font-medium text-slate-600">
          <Link href="/dashboard" className="hover:text-slate-900 transition-colors py-2">Inicio</Link>
          <Link href="/user" className="hover:text-slate-900 transition-colors py-2">Usuario</Link>
          {/* Ejemplo de estado Activo (Cliente en tu imagen) */}
          <Link href="/client" className="text-slate-900 border-b-2 border-slate-900 py-2">Cliente</Link>
          <Link href="/schedule" className="hover:text-slate-900 transition-colors py-2">Horario</Link>
          <Link href="/projection" className="hover:text-slate-900 transition-colors py-2">Proyección</Link>
          <Link href="/contribution" className="hover:text-slate-900 transition-colors py-2">Contribución</Link>
        </div>

        <Link href="/">
            <Button variant="default" className="bg-[#3B6B9A] hover:bg-[#2A527A] rounded-full px-6">
            Salir
            </Button>
        </Link>
      </nav>

      {/* Contenido dinámico de las páginas */}
 
    </div>
  )
}