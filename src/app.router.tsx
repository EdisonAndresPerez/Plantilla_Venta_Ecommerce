import { lazy } from "react";

import { createHashRouter, Navigate } from "react-router-dom";
import { ShopLayout } from "./features/catalog/layouts/ShopLayout";
import { HomePage } from "./features/catalog/pages/home/HomePage";
import { ProductPage } from "./features/catalog/pages/product/ProductPage";
import { GenderPage } from "./features/catalog/pages/gender/GenderPage";
import LoginPage from "./features/auth/pages/login/LoginPage";
import { RegisterPage } from "./features/auth/pages/register/RegisterPage";

import { AdminProductFormPage } from "./features/admin/pages/product/AdminProductFormPage";
import { AdminProductsListPage } from "./features/admin/pages/products/AdminProductsListPage";
import { DashboardPage } from "./features/admin/pages/dashboard/DashboardPage";
import { SmartRedirect } from "./shared/components/SmartRedirect";
import { AboutPage } from "./features/catalog/pages/about/AboutPage";
import { AdminAuthenticatedRoute,  NoAuthenticatedRoute, AuthenticatedRoute } from "./shared/components/routes/ProtectedRoutes";
import { CartPage } from "./features/cart/pages/cart/CartPage";
import { CheckoutPage } from "./features/checkout/pages/checkout/CheckoutPage";
import { PaymentPage } from "./features/checkout/pages/checkout/PaymentPage";
import { OrderConfirmPage } from "./features/checkout/pages/orders/OrderConfirmPage";
import { OrdersListPage } from "./features/checkout/pages/orders/OrdersListPage";




const AuthLayoutLazy = lazy(() => import("./features/auth/layouts/AuthLayout"));
const AdminLayoutLazy = lazy(() => import("./features/admin/layouts/AdminLayout"));



export const AppRouter = createHashRouter([
  //rutas publicas
  {
    path: "/",
    element: <ShopLayout />,
    //rutas hijas
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "cart",
        element: <CartPage/>,
      },
      {
        path: "product/:idSlug",
        element: <ProductPage />,
      },
      {
        path: "gender/:gender",
        element: <GenderPage />,
      },
      {
        path: "about",
        element: <AboutPage/>,
      }
    ],
  },

  //Rutas Autenticacion
  {
    path: "/auth",
    element: 
    <NoAuthenticatedRoute>
      <AuthLayoutLazy />,
    </NoAuthenticatedRoute>,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "*",
        element: <Navigate to="/auth/login" replace />,
      },
    ],
  },
  //rutas administrativas
  {
    path: "/admin",
    element:
    <AdminAuthenticatedRoute>
      <AdminLayoutLazy />,
    </AdminAuthenticatedRoute> ,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <AdminProductsListPage />,
      },
      {
        path: "products/:id",
        element: <AdminProductFormPage />,
      },
      {
        path: "*",
        element: <Navigate to="/admin" replace />,
      },
    ],
  },

  //Rutas protegidas del carrito y pagos
  {
    path: "/checkout",
    element: <AuthenticatedRoute><ShopLayout /></AuthenticatedRoute>,
    children: [
      {
        index: true,
        element: <CheckoutPage />,
      },
    ],
  },
  {
    path: "/payment/:orderId",
    element: <AuthenticatedRoute><ShopLayout /></AuthenticatedRoute>,
    children: [
      {
        index: true,
        element: <PaymentPage />,
      },
    ],
  },
  {
    path: "/order/:orderId",
    element: <ShopLayout />,
    children: [
      {
        index: true,
        element: <OrderConfirmPage />,
      },
    ],
  },
  {
    path: "/orders",
    element: <AuthenticatedRoute><ShopLayout /></AuthenticatedRoute>,
    children: [
      {
        index: true,
        element: <OrdersListPage />,
      },
    ],
  },

  //Ruta para manejar rutas no encontradas - redirige inteligentemente según el prefijo
  {
    path: "*",
    element: <SmartRedirect />,
  },
]);
