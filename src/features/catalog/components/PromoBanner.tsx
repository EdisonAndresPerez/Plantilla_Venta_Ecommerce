import { useEffect, useState, type ReactNode } from "react";
import { Rocket } from "lucide-react";

import promocionGif from "@/shared/assets/promocionGif.gif";
interface PromoItem {
  id: string;
  title: string;
  subtitle: string;
  icon: ReactNode;
}
const iconClassName = "w-7 h-7 text-[#FFF7A7] shrink-0";

const PROMOS: PromoItem[] = [
  {
    id: "ajuste-precios",
    title: "Ajuste de precios",
    subtitle: "En un plazo de 30 días",
    icon: (
      <svg
        className={iconClassName}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v10" />
        <path d="M15 9.5a2.5 2.5 0 0 0-5 0c0 2.5 5 2.5 5 5a2.5 2.5 0 0 1-5 0" />
      </svg>
    ),
  },
  {
    id: "entrega-garantizada",
    title: "Entrega garantizada",
    subtitle: "Reembolso por cualquier problema",
    icon: (
      <svg
        className={iconClassName}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "envio-gratis",
    title: "Envío estándar gratis",
    subtitle: "En todos los pedidos",
    icon: (
      <svg
        className={iconClassName}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11" />
        <path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2" />
        <circle cx="7" cy="18" r="2" />
        <path d="M15 18H9" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    ),
  },
];

interface PromoBannerProps {
  intervalMs?: number;
  onSelectPromo?: (promo: PromoItem) => void;
  gifSrc?: string;
}

export const PromoBanner = ({
  intervalMs = 3500,
  onSelectPromo,
  gifSrc = promocionGif,
}: PromoBannerProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || PROMOS.length <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROMOS.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [intervalMs, isPaused]);

  return (
    <div
      className="w-full bg-black text-[#FFF7A7] select-none overflow-hidden border-b border-white/15"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-label="Promociones y garantías"
    >
      {/* Grid de 3 columnas en escritorio: Izquierda (Entrega) | Centro (Carrusel) | Derecha (GIF) */}
      <div className="max-w-7xl mx-auto border-x border-white/15 grid grid-cols-1 md:grid-cols-3">
        
        {/* 1. Columna izquierda: Anuncio de entrega */}
        <div className="flex h-14 md:h-16 items-center justify-center gap-3 px-4 border-b md:border-b-0 md:border-r border-white/15">
          <Rocket
            size={30}
            strokeWidth={2.5}
            className="promo-delivery-icon shrink-0 text-[#FFF7A7] animate-bounce"
            aria-hidden="true"
          />
          <div className="flex flex-col text-left leading-tight">
            <span className="text-[13px] lg:text-sm font-bold uppercase tracking-tight text-[#FFF7A7]">
              ¡Entregamos a toda velocidad!
            </span>
            <span className="text-[12px] text-[#FFF7A7]/90">
              Tu pedido, más cerca de ti
            </span>
          </div>
        </div>

        {/* 2. Columna central: Carrusel de promociones */}
        <ul className="relative h-14 md:h-16 flex items-center justify-center m-0 p-0 list-none">
          {PROMOS.map((promo, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={promo.id}
                inert={!isActive}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${
                  isActive
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 translate-y-2 pointer-events-none"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectPromo?.(promo)}
                  className="flex items-center gap-3 px-4 py-1.5 rounded hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF7A7] transition-colors cursor-pointer text-left"
                >
                  {promo.icon}
                  <div className="flex flex-col leading-tight">
                    <span className="text-[14px] font-bold tracking-tight text-[#FFF7A7]">
                      {promo.title}
                    </span>
                    <span className="text-[12px] font-normal text-[#FFF7A7]/90">
                      {promo.subtitle}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {/* 3. Columna derecha: GIF */}
        <div className="hidden md:flex items-center justify-center h-16 border-l border-white/15 overflow-hidden bg-black">
          <img
            src={gifSrc}
            alt="Nuevos lanzamientos cada semana en tienda"
            className="w-full h-auto object-cover scale-[1.2]"
          />
        </div>

      </div>
    </div>
  );
};