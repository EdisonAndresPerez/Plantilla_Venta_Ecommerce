import { cn } from "@/shared/lib/utils";
import { Link, useLocation } from "react-router";
import { getNavLinks } from "./navLinks";

const HeaderDesktopNav = () => {
  const { pathname } = useLocation();
  const navLinks = getNavLinks(pathname);

  return (
    <nav className="hidden md:flex items-center space-x-1">
      {navLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className={cn(
            "px-3 lg:px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 hover:bg-primary/10 hover:text-primary",
            link.active ? "underline underline-offset-4" : "",
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default HeaderDesktopNav;
