import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

export default function Home() {
  return (
    // Contenedor principal: Centra la tarjeta y aplica un fondo gris muy sutil
    <div className="flex items-center justify-center min-h-screen bg-slate-50 px-4">
      <Card className="w-full max-w-sm shadow-sm border-slate-200">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
            Gran Base de Misiones de Paz HCF
          </CardTitle>
          <CardDescription className="text-slate-500">
            Ingresa tus credenciales para acceder al sistema
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ci">Cédula</Label>
            <Input 
              id="ci" 
              type="text" 
              placeholder="12345678" 
              className="focus-visible:ring-slate-400"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Contraseña</Label>
            </div>
            <Input 
              id="password" 
              type="password" 
              className="focus-visible:ring-slate-400"
              placeholder="123"
            />
          </div>
        </CardContent>
        
        
        <CardFooter>
          <Link href="/dashboard" className="w-full">
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white">
              Iniciar Sesión
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
