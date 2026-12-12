import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import { CustomLogo } from "../CustomLogo";
import { PromoBanner } from "../PromoBanner";
import { useStoreAuth } from "@/auth/store/auth.store";
import { useFavoritesStore } from "@/shop_front/store/favorites.store";
import { useCartStore } from "@/shop_front/store/cart.store";
import HeaderDesktopNav from "./HeaderDesktopNav";
import HeaderSearch from "./HeaderSearch";
import MenuMovilEncabezado from "./MenuMovilEncabezado";
import AccionesEscritorioEncabezado from "./AccionesEscritorioEncabezado";
import { getNavLinks } from "./navLinks";

export const CustomHeader = () => {
  const { authStatus, logout, isAdmin } = useStoreAuth();

  const favoritesCount = useFavoritesStore((state) => state.favoriteIds.length);
  const cartItemsCount = useCartStore((state) => state.getTotalItems());

  const cartCount = authStatus === "authenticated" ? cartItemsCount : 0;

  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = getNavLinks(pathname);

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-lg shadow-primary/5">

        <PromoBanner />

        <div className="glass-effect">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex h-16 sm:h-18 items-center justify-between">
              
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden hover:bg-primary/10"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>

              <div className="flex-1 md:flex-none flex justify-center md:justify-start">
                <CustomLogo />
              </div>

              <HeaderDesktopNav />

              <div className="flex items-center space-x-2 sm:space-x-3">
                <HeaderSearch variant="desktop" />

                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden hover:bg-primary/10 rounded-full"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <Search className="h-5 w-5" />
                </Button>

                <AccionesEscritorioEncabezado
                  estadoAuth={authStatus}
                  esAdmin={isAdmin()}
                  alCerrarSesion={logout}
                />

                <Link
                  to="/cart"
                  aria-label="Ir al carrito"
                  className="transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <Button
                    size="icon"
                    className="relative button-gradient rounded-full h-10 w-10 sm:h-11 sm:w-11 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                  >
                    <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                    {favoritesCount > 0 && (
                      <span className="absolute -top-1 -left-1 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-yellow-500 text-white text-[10px] sm:text-xs font-bold flex items-center justify-center shadow-lg animate-bounce">
                        {favoritesCount}
                      </span>
                    )}
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-green-500 text-white text-[10px] sm:text-xs font-bold flex items-center justify-center shadow-lg animate-bounce">
                        {cartCount}
                      </span>
                    )}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <MenuMovilEncabezado
        abierto={mobileMenuOpen}
        alCerrar={() => setMobileMenuOpen(false)}
        enlaces={navLinks}
        estadoAuth={authStatus}
        esAdmin={isAdmin()}
        alCerrarSesion={logout}
      />
    </>
  );
};
