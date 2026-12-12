import {
  ShieldCheck,
  Lock,
  CreditCard,
  Truck,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

interface CommitmentItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

const COMMITMENTS: CommitmentItem[] = [
  {
    id: "privacidad-segura",
    label: "Privacidad segura",
    icon: Lock,
  },
  {
    id: "pagos-seguros",
    label: "Pagos seguros",
    icon: CreditCard,
  },
  {
    id: "entrega-garantizada",
    label: "Entrega garantizada",
    icon: Truck,
  },
];

interface Props {
  badgeText?: string;
  title: {
    primary?: string;
    secondary?: string;
  };
  subtitle: {
    intro?: string;
    highlights: {
      text1?: string;
      text2?: string;
      text3?: string;
    };
  };
  onSelectCommitment?: (item?: CommitmentItem) => void;
}

export const CustomJumbotron = ({
  badgeText,
  title,
  subtitle,
  onSelectCommitment,
}: Props) => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-4 pb-12 sm:pt-6 sm:pb-16 md:pb-20 px-4 lg:px-8 relative overflow-hidden">
        {/* Banner verde de compromisos */}
        <div className="container mx-auto mb-8 sm:mb-12 relative z-10">
          <div
            onClick={() => onSelectCommitment?.()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectCommitment?.();
              }
            }}
            aria-label="Nuestro compromiso con ustedes"
            className="w-full max-w-5xl mx-auto min-h-11 px-4 py-2 rounded-lg text-white flex flex-wrap items-center justify-between gap-3 cursor-pointer shadow-sm hover:brightness-105 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  -45deg,
                  rgba(255, 255, 255, 0.06) 0px,
                  rgba(255, 255, 255, 0.06) 8px,
                  transparent 8px,
                  transparent 16px
                ),
                linear-gradient(90deg, #0b7a0b 0%, #199419 50%, #0b7a0b 100%)
              `,
            }}
          >
            {/* Izquierda */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-6 h-6 rounded-full bg-white text-[#0b7a0b] flex items-center justify-center shrink-0">
                <ShieldCheck
                  className="w-4 h-4 stroke-[2.5]"
                  aria-hidden="true"
                />
              </div>
              <span className="text-[14px] sm:text-[15px] font-bold tracking-tight">
                Nuestro compromiso con ustedes
              </span>
            </div>

            {/* Derecha */}
            <div className="flex items-center flex-wrap gap-y-1">
              {COMMITMENTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="flex items-center">
                    {index > 0 && (
                      <span
                        className="h-3.5 w-px bg-white/40 mx-3 hidden sm:inline-block"
                        aria-hidden="true"
                      />
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCommitment?.(item);
                      }}
                      className="flex items-center gap-1.5 text-[13px] sm:text-[14px] font-medium text-white/95 hover:text-white hover:underline cursor-pointer mr-3 sm:mr-0"
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  </div>
                );
              })}

              <ChevronRight
                className="w-4 h-4 text-white/90 ml-1 sm:ml-2.5 shrink-0"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Contenido principal del Jumbotron */}
        <div className="container mx-auto text-center relative z-10">
          {badgeText && (
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-4 sm:mb-6 animate-float">
              {badgeText}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4 sm:mb-6 px-2">
            <span className="text-gradient">{title.primary}</span>{" "}
            <span className="text-gradient-secondary">{title.secondary}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-4">
            {subtitle.intro}
            <span className="text-primary font-medium">
              {" "}
              {subtitle.highlights.text1}
            </span>
            ,
            <span className="text-purple-500 font-semibold">
              {" "}
              {subtitle.highlights.text2}
            </span>{" "}
            y
            <span className="text-pink-500 font-semibold">
              {" "}
              {subtitle.highlights.text3}
            </span>
            .
          </p>
        </div>
      </section>
    </>
  );
};