# 🛒 Bunker|Shop - Frontend E-Commerce

Frontend oficial de la plataforma de e-commerce de alto rendimiento **Bunker|Shop**. Diseñado y desarrollado con un enfoque estricto en la experiencia de usuario (UX/UI), velocidad de carga, y escalabilidad.

Este frontend consume servicios de una REST API y ofrece un catálogo público completo, persistencia local de carrito y favoritos, pasarela de pago integrada con **Stripe**, autenticación de sesión con **Firebase**, y un panel de administración avanzado para control de inventarios.

---

## ✨ Características Principales

### 🛍️ Tienda y Catálogo
- **Filtros Combinados:** Filtrado en tiempo real por tallas, rangos de precio y búsqueda por texto.
- **Reinicios de Paginación Inteligentes:** Corrección de paginación integrada que restablece automáticamente el offset al cambiar de filtros.
- **Vista Dual de Productos:** Alternancia de diseño de cuadrícula (Grid) y lista (List) para adaptarse a la preferencia del cliente.
- **Persistencia de Estado:** Carrito de compras y favoritos guardados de manera persistente en el navegador del usuario.

### 🔐 Seguridad y Autenticación
- **Seguridad Robusta:** Rutas protegidas mediante middlewares de enrutamiento que separan el acceso público, el panel de usuario y las vistas de administración.
- **Múltiples Proveedores:** Autenticación con credenciales clásicas y soporte configurado para inicio de sesión social.
- **Limpieza de Sesión:** Al cerrar sesión se limpia automáticamente el estado local y los productos guardados en el carrito para evitar mezcla de información entre cuentas.

### 📊 Panel de Administración (Backoffice)
- **Métricas Analíticas en Tiempo Real:** Dashboard con reportes exactos de stock total, valor monetizado del inventario y porcentaje de productos activos.
- **CRUD de Inventario:** Tabla interactiva para ver, crear, editar y eliminar productos con validación estricta del tipado en TypeScript.

---

## 🛠️ Stack Tecnológico

El proyecto está construido utilizando herramientas de última generación en el ecosistema de JavaScript/React:

| Componente | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Core** | React 19 + TypeScript 5.9 | Framework y tipado estricto |
| **Build Tool** | Vite 7 (con SWC) | Bundler ultrarrápido y desarrollo ágil |
| **Routing** | React Router v7 | Enrutador declarativo y manejador de vistas |
| **Server State** | TanStack React Query v5 | Caching de red y sincronización con el backend |
| **Client State** | Zustand v5 | Almacenamiento global persistente (Carrito/Favoritos/Auth) |
| **Styling & UI** | Tailwind CSS v4 + Radix UI | Estilos responsivos y componentes accesibles |
| **Animations** | Framer Motion | Transiciones fluidas y micro-animaciones |
| **Payment Gateway** | Stripe Elements | Interfaz segura de procesamiento de tarjetas |
| **Auth Provider** | Firebase Auth | Gestión de identidad de usuarios |

---

## 🏗️ Arquitectura y Estructura del Código

La estructura de carpetas sigue un patrón de diseño modular agrupado por dominios lógicos y responsabilidades:

```bash
src/
├── admin/               # Módulos y vistas administrativas (Dashboard, CRUD Productos, Formularios)
├── api/                 # Configuración global de Axios e instancia del cliente HTTP para la API
├── auth/                # Lógica de autenticación (Vistas de Login/Registro, Zustand store de auth y hooks)
├── components/          # Componentes de diseño del sistema (Design System) y rutas protegidas (ProtectedRoutes)
├── firebase/            # Configuración de inicialización del SDK de Firebase
├── hooks/               # Custom hooks globales y hooks de filtros reutilizables
├── interfaces/          # Definiciones estrictas de TypeScript para los tipos de datos del dominio
├── lib/                 # Funciones de utilidad globales, formateadores de moneda y diseño responsivo
└── shop_front/          # Páginas públicas (Home, catálogo, páginas de producto, favoritos, carrito y pagos)
```

---

## 📦 Instalación y Configuración Local

### Requisitos Previos
- Node.js (versión 18 o superior recomendada)
- Un backend REST API corriendo local o remotamente

### Pasos de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/EdisonAndresPerez/Plantilla_Venta_Ecommerce.git
   cd ecomerce-plantilla
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto y define las siguientes variables:
   ```env
   VITE_API_URL=http://localhost:3001/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SKVYVK49sje36zFt1g0suP8HpLtTA7jGTxaZ7n7qZaMhNNGJLWYiqir2R6i0vbnlzVstoPFDuWYqRwXGaMKYhq300YRby2nJv
   ```

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en: [http://localhost:5173](http://localhost:5173)

5. **Compilar para producción:**
   ```bash
   npm run build
   ```

---

## 🔑 Credenciales de Prueba y Datos de Pago

Para probar el flujo completo de la plataforma (acceso administrativo, compras y pagos con Stripe), utiliza las siguientes credenciales configuradas para el entorno de desarrollo:

### 👤 Cuentas de Acceso

> [!IMPORTANT]  
> Solo los usuarios con rol de administrador (Admin) pueden acceder a la ruta `/admin` y ver el panel de control de inventarios.

| Rol / Tipo de Usuario | Correo Electrónico (Email) | Contraseña (Password) |
| :--- | :--- | :--- |
| **Administrador (Admin)** | `test1@google.com` | `Abc123` |
| **Cliente General (Prueba)** | `test2@google.com` | `Abc123` |

### 💳 Tarjeta de Pago en Staging (Pasarela Stripe)

> [!NOTE]  
> Utiliza estos datos en la interfaz de pago de Stripe durante el proceso de checkout.

| Campo | Valor de Prueba |
| :--- | :--- |
| **Número de Tarjeta** | `4242 4242 4242 4242` |
| **Fecha de Vencimiento** | Cualquier fecha futura (ej. `12/34`) |
| **CVC** | Cualquier número de 3 dígitos (ej. `123`) |
| **Nombre del Titular** | Cualquier nombre (ej. `Juan Pérez`) |
| **Código Postal (C.P.)** | Cualquier valor numérico de 5 dígitos (ej. `28001`) |

---

## 📄 Licencia y Desarrollo

Este proyecto se encuentra bajo desarrollo privado. Para contribuciones o modificaciones en los hooks de consulta de datos o modelos del inventario, contacta al administrador del repositorio.
