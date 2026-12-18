import { Link } from "react-router";
import { Button } from "@/shared/components/ui/button";

type AccionesEscritorioEncabezadoProps = {
  estadoAuth: string;
  esAdmin: boolean;
  alCerrarSesion: () => void;
};

const AccionesEscritorioEncabezado = ({
  estadoAuth,
  esAdmin,
  alCerrarSesion,
}: AccionesEscritorioEncabezadoProps) => {
  return (
    <div className="hidden md:flex items-center gap-2">
      {estadoAuth === "not-authenticated" ? (
        <Link to="/auth/login">
          <Button
            variant="default"
            size="sm"
            className="cursor-pointer text-xs bg-yellow-500 hover:bg-amber-400 text-black font-semibold"
          >
            <span>Iniciar Sesión</span>
          </Button>
        </Link>
      ) : (
        <>
          <Link to="/orders">
            <Button variant="ghost" size="sm" className="cursor-pointer text-xs">
              Mis Órdenes
            </Button>
          </Link>
          <Button
            variant="default"
            size="sm"
            className="cursor-pointer text-xs"
            onClick={alCerrarSesion}
          >
            <span>Cerrar Sesión</span>
          </Button>
        </>
      )}

      {esAdmin && (
        <Link to="/admin" className="hidden lg:inline-block">
          <Button
            variant="default"
            size="sm"
            className="cursor-pointer text-xs bg-yellow-500 hover:bg-amber-400 text-black font-semibold"
          >
            Panel Administrativo
          </Button>
        </Link>
      )}
    </div>
  );
};

export default AccionesEscritorioEncabezado;
