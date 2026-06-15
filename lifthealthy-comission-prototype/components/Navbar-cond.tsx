"use client"; // Necesario para leer la URL en el navegador

import { usePathname } from "next/navigation";
import Navbar from "./Navbar"; // Tu componente visual del Navbar

export function NavbarCondicional() {
  const pathname = usePathname();

  // Si estamos en el login (ruta "/"), no renderizamos nada
  if (pathname === "/") {
    return null;
  }

  // En cualquier otra ruta, mostramos el Navbar
  return <Navbar />;
}