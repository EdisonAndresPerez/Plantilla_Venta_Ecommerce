# Plantilla_Venta_Ecommerce (React + Vite)

Frontend ecommerce (Bunker|Shop). Repo git independiente — ejecutar comandos aquí, no en la carpeta padre.

## Comandos (npm, `package-lock.json`)
- Instalar/dev: `npm install` · `npm run dev` (Vite, http://localhost:5173)
- Build: `npm run build` (ejecuta `tsc -b && vite build`)
- Lint: `npm run lint` (ESLint flat config)
- Preview build: `npm run preview`
- No hay script de tests en `package.json`; no inventar. Verificar cambios con `npm run lint` y `npm run build`.

## Env / runtime
- `.env` requiere `VITE_API_URL` (baseURL Axios en `src/shared/api/tesloApi.ts`; interceptor agrega `Authorization: Bearer <localStorage.token>`) y `VITE_STRIPE_PUBLISHABLE_KEY`. Ver `.env.template`/`README.md`.
- Router: `createHashRouter` en `src/app.router.tsx` (rutas con `/#/...`). `AuthLayout` y `AdminLayout` se cargan con `lazy()`.
- Bootstrap (`src/TesloShopApp.tsx`): `QueryClientProvider` + `CheckAuthProvider` (TanStack Query llama `useStoreAuth().checkAuthStatus` al montar) + `RouterProvider` + Sonner `Toaster`.
- Alias: `@/*` -> `src/*` (`vite.config.ts`, `tsconfig.app.json`); `components.json` (shadcn) apunta a `@/shared/*`.

## Arquitectura (Feature-Based)
- `src/features/auth/` — login/registro, `store/auth.store.ts` (Zustand, JWT + Firebase social), actions, layouts.
- `src/features/catalog/` — home/gender/product/about, layout+header/footer, cards/filtros/jumbotron, `hooks/useProducts.tsx`, `actions/get-products-action|get-product-by-id`.
- `src/features/cart/` — `pages/cart/CartPage.tsx`, stores persistidos Zustand (`cart-store`, `favorites-store`).
- `src/features/checkout/` — checkout/pago/confirmación/listado de órdenes + actions Stripe/órdenes.
- `src/features/admin/` — dashboard, CRUD producto, hook `useProduct`, actions admin.
- `src/shared/` — `api/` (Axios), `components/` (UI shadcn en `ui/`, rutas protegidas, Loading/Not404/ScrollToTop/SmartRedirect), `lib/`, `interfaces/`, `hooks/` (p.ej. `useProductFilters`), `firebase/`, `assets/`, `mock/`.
- Reglas: UI compartida sin lógica de negocio en `shared/`; estado servidor = TanStack Query; estado cliente = Zustand; evitar dependencias entre features (si surge, extraer a `shared/` o exponer API de la feature). `app.router.tsx` es el punto de composición.

## Convenciones y gotchas
- Auth dual: JWT backend (`token` localStorage) y Firebase social (`firebase_token`/`firebase_user`); `logout()` limpia tokens y `useCartStore.clearCart()`. `isAdmin()` por `user.roles`.
- Guards (`src/shared/components/routes/ProtectedRoutes.tsx`): `AuthenticatedRoute`, `NoAuthenticatedRoute`, `AdminAuthenticatedRoute` (`authStatus === "checking"` -> `null`).
- Productos: actions construyen/normalizan URLs de imagen con `${VITE_API_URL}/files/product/${image}`; admin sube archivos a `/files/product` (FormData).
- Filtros catálogo: `useProductFilters` sincroniza `sizes/price/search/page` en query params; buscar purga otros filtros; cambiar filtro resetea `page`.
- `gender` en dominio = categoría (`camisetas|sudaderas|chaquetas|accesorios`, `src/shared/interfaces/product.interface.ts`).
- Carrito identifica ítems por `product.id + size`; stores con `persist`.
- UI: Tailwind v4 (`@tailwindcss/vite`), shadcn/Radix, iconos `lucide-react`, toasts `sonner`. No agregar comentarios/emojis innecesarios.

## Git / flujo
- Remote real: `origin` -> `Plantilla_Venta_Ecommerce.git`, rama `main` (no hay `develop` en remote). README dice PR a `main`; `CONTRIBUTING.md`/`FLUJO_GIT.md` mencionan `develop` (desalineado) — seguir remoto real y confirmar con el usuario si pide otro flujo.
- Commits convencionales en español (`tipo(area): descripcion`), pequeños y verificables. Antes de commitear: `npm run lint` y `npm run build`.
- Puede haber cambios locales sin commitear (`CONTRIBUTING.md`, `README.md`, `FLUJO_GIT.md`); no revertirlos.
