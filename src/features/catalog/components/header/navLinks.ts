export const getNavLinks = (pathname: string) => [
  { to: "/", label: "Todo", active: pathname === "/" },
  { to: "/gender/camisetas", label: "Camisetas", active: pathname === "/gender/camisetas" },
  { to: "/gender/sudaderas", label: "Sudaderas", active: pathname === "/gender/sudaderas" },
  { to: "/gender/chaquetas", label: "Chaquetas", active: pathname === "/gender/chaquetas" },
  { to: "/gender/accesorios", label: "Accesorios", active: pathname === "/gender/accesorios" },
];
