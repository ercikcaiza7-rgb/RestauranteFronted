# Restaurante ITQ – Frontend Web (Angular)

Aplicación web responsiva desarrollada en **Angular** (Standalone Components + Signals) para la gestión de pedidos mediante escaneo de códigos QR por mesa, catálogo gastronómico por categorías, flujo de atención en sala y cocina, y panel administrativo completo.

## Enlace en Producción
* **Aplicación Web (Netlify):** `restauranteerick.netlify.app`
* **Backend API (MonsterASP.NET):** `https://admin.monsterasp.net/app/dashboard`

## Tecnologías Utilizadas
* **Angular** (Standalone Components, Signals, Reactive/Template Forms, Functional Guards & HTTP Interceptors)
* **TypeScript / HTML5 / CSS3** (Diseño responsivo móvil y escritorio)
* **Despliegue continuo:** GitHub + Netlify

## Roles y Funcionalidades Principales
* **Cliente / Visitante:** Exploración de carta y categorías, filtrado por nombre o categoría, escaneo de QR por mesa (`?mesa=X`), carrito de compras y seguimiento de pedido.
* **Mesero:** Visualización de pedidos entrantes, confirmación de órdenes (`Pendiente` -> `Confirmado`) y entrega en mesa (`Listo` -> `Entregado`).
* **Cocina:** Tablero de preparación de pedidos (`Confirmado` -> `EnPreparacion` -> `Listo`).
* **Administrador:** Gestión completa de platos con previsualización de imagen, categorías, usuarios y roles, generación/descarga de códigos QR por mesa y reporte diario de ventas.

## Cómo Ejecutar el Proyecto Localmente
1. Clonar el repositorio e ingresar a la carpeta del proyecto:
   ```bash
   git clone https://github.com
   cd RestauranteFronted/RestauranteItq
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Verificar la URL de la API en `src/environments/environment.ts` (apunta por defecto a producción; para pruebas locales cambiar `apiUrl` a `http://localhost:5xxx`).
4. Iniciar el servidor de desarrollo:
   ```bash
   npm start
   ```
5. Abrir el navegador en `http://localhost:4200`.
