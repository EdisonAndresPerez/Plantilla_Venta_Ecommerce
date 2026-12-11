import { Input } from "@/components/ui/input";
import { useProductFilters } from "@/hooks/useProductFilters";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

type HeaderSearchProps = {
  variant: "desktop" | "mobile";
  onSearch?: () => void;
};

const HeaderSearch = ({ variant, onSearch }: HeaderSearchProps) => {
  const { currentSearch, setSearch } = useProductFilters();
  const [searchInput, setSearchInput] = useState(currentSearch);

  useEffect(() => {
    setSearchInput(currentSearch);
  }, [currentSearch]);

  const scrollToProductsSection = () => {
    setTimeout(() => {
      const productsSection = document.getElementById("products-section");
      if (!productsSection) {
        return;
      }
      const yOffset = -80;
      const y =
        productsSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 100);
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearch(searchInput);
    scrollToProductsSection();
    onSearch?.();
  };




  if (variant === "mobile") {
    return (
      <form className="relative" onSubmit={handleSearchSubmit}>
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar productos..."
          className="pl-9 w-full h-10 rounded-full border-2 border-border bg-muted/50 focus:border-primary focus:bg-white transition-all"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </form>
    );
  }

  return (
    <div className="hidden md:flex items-center">
      <form className="relative group" onSubmit={handleSearchSubmit}>
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input
          placeholder="Buscar productos..."
          className="pl-11 w-40 sm:w-48 xl:w-64 h-11 rounded-full border-2 border-transparent bg-muted/50 focus:border-primary focus:bg-white transition-all duration-300"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </form>
    </div>
  );
};

export default HeaderSearch;
