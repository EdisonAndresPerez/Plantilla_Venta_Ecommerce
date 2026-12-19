import { Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";
import HeaderSearch from "./HeaderSearch";

type EnlaceNavegacion = {
  to: string;
  label: string;
  active: boolean;
};

type MenuMovilEncabezadoProps = {
  abierto: boolean;
  alCerrar: () => void;
  enlaces: EnlaceNavegacion[];
  estadoAuth: string;
  esAdmin: boolean;
  alCerrarSesion: () => void;
};

const MenuMovilEncabezado = ({
  abierto,
  alCerrar,
  enlaces,
  estadoAuth,
  esAdmin,
  alCerrarSesion,
}: MenuMovilEncabezadoProps) => {
  if (!abierto) return null;

  return (
    <div className="fixed inset-0 top-[7.5rem] sm:top-32 z-40 md:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={alCerrar} />
      <div className="relative bg-background border-b border-border shadow-lg">
        <div className="p-4 border-b border-border md:hidden">
          <HeaderSearch variant="mobile" onSearch={alCerrar} />
        </div>
        <nav className="container mx-auto px-4 py-4 space-y-1">
          {enlaces.map((enlace) => (
            <Link
              key={enlace.to}
              to={enlace.to}
              onClick={alCerrar}
              className={cn(
                "block px-4 py-3 text-base font-medium rounded-lg transition-all duration-300",
                enlace.active ? "bg-primary/10 text-primary" : "hover:bg-primary/5",
              )}
            >
              {enlace.label}
            </Link>
          ))}

          <div className="pt-4 space-y-2 border-t border-border">
            {estadoAuth === "not-authenticated" ? (
              <Link to="/auth/login" onClick={alCerrar}>
                <Button className="w-full cursor-pointer bg-yellow-500 hover:bg-amber-400 text-black font-semibold">
                  Iniciar Sesión
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/orders" onClick={alCerrar}>
                  <Button variant="outline" className="w-full cursor-pointer">
                    Mis Órdenes
                  </Button>
                </Link>
                <Button
                  variant="default"
                  className="w-full cursor-pointer"
                  onClick={() => {
                    alCerrarSesion();
                    alCerrar();
                  }}
                >
                  Cerrar Sesión
                </Button>
              </>
            )}
            {esAdmin && (
              <Link to="/admin" onClick={alCerrar}>
                <Button variant="outline" className="w-full cursor-pointer">
                  Panel Administrativo
                </Button>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default MenuMovilEncabezado;
