import { Outlet } from "react-router";
import { CustomHeader } from "../components/header/Header";
import { CustomFooter } from "../components/CustomFooter";
import { ScrollToTop } from "@/shared/components/ScrollToTop";

export const ShopLayout = () => {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <CustomHeader />
      <Outlet />
      <CustomFooter />
    </div>
  );
};
