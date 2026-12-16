# Explicación del Frontend — Restaurante ITQ

## Carpetas de configuración y agentes (`.agent/` y `.github/skills/`)

- `.agent/skills/frontend-design/SKILL.md` y `.github/skills/frontend-design/SKILL.md` contienen la misma *Agent Skill* de diseño frontend.
- Una *Agent Skill* reúne instrucciones reutilizables para que el agente mantenga una dirección visual coherente al crear o modificar interfaces.
- La guía propone una estética gastronómica cálida: fondos marfil, texto oscuro, verde bosque, terracota y acentos dorados.
- También establece tipografía editorial, tarjetas limpias, espacios equilibrados, transiciones suaves, estados de enfoque y responsividad móvil/escritorio.

## Carpeta `public/`

- `public/platos/` contiene las imágenes reales de los platos del menú, como cocada, fritada, hornado, guatita y seco de pollo.
- `public/favicon.ico` es el icono que aparece en la pestaña del navegador.
- En la estructura actual no existe `public/_redirects`; el enrutamiento SPA de Netlify se configura en `netlify.toml`, mediante una regla que envía todas las rutas a `index.html`.

## Configuración base (`src/environments/`, `src/styles.css`, `src/app/app.ts`, `app.routes.ts`, `app.config.ts`)

- `src/environments/environment.ts` define la URL de producción de la API: `http://restauranteitqnet.runasp.net`.
- `src/styles.css` contiene variables globales de color, tipografía, radios, sombras y reglas generales de accesibilidad.
- `src/app/app.ts` controla la barra de navegación, el menú móvil, la sesión activa y los enlaces visibles según el rol.
- `src/app/app.routes.ts` declara las rutas públicas y protegidas, aplicando `authGuard` y `rolGuard` cuando corresponde.
- `src/app/app.config.ts` registra el router, la hidratación y `HttpClient` con `authInterceptor` para las peticiones HTTP.

## Carpeta `src/app/core/` (o `guards/`, `interceptors/`, `models/`)

- `auth.guard.ts` verifica si existe una sesión activa; si no, redirige al login.
- `rol.guard.ts` compara el rol del usuario con los roles permitidos por cada ruta.
- `auth.interceptor.ts` agrega automáticamente el token JWT a las peticiones y, ante un `401`, cierra la sesión y vuelve al login.
- `models/` define interfaces TypeScript para autenticación, carrito, categorías, pedidos, platos y reportes, evitando datos sin estructura.

## Carpeta `src/app/services/`

- `AuthApi` consume login, registro de cliente y datos de sesión del usuario.
- `MenuApi` consume los endpoints de platos y categorías; en este proyecto no hay servicios separados `PlatosApi` ni `CategoriasApi`.
- `Pedidos` consume pedidos activos y el avance de estados.
- `ReporteApi` consume el reporte diario por fecha.
- `UsuariosApi` consume la lista, creación, edición y cambio de estado de usuarios.
- `Carrito` administra productos, cantidades, historial y mesa seleccionada; es el equivalente práctico de `CarritoService`.
- `admin-mesas` y `pedido` llaman directamente a `HttpClient`; actualmente no existe un `MesasApi` separado.

## Carpeta `src/app/pages/` y vistas públicas

- Cada vista separa `.ts` para lógica, signals y llamadas a servicios; `.html` para la estructura visual; y `.css` para estilos encapsulados por componente.
- Esta división facilita leer, mantener y explicar cada pantalla sin mezclar comportamiento, contenido y diseño.

- `inicio` presenta el hero, acceso a carta/pedido y enlaces personalizados según la sesión y el rol.
- `carta-p` muestra platos, filtros, categorías, detalle y agregado al carrito.
- `categorias` presenta las categorías disponibles y conduce a la carta filtrada.
- `pedido` permite elegir mesa o domicilio, revisar el carrito y enviar el pedido.
- `login` autentica al usuario y redirige según su rol o la URL de retorno.
- `registro` crea una cuenta de cliente y inicia la sesión.
- `mesero` muestra pedidos activos y permite avanzar su estado.
- `cocina` presenta pedidos de cocina y permite avanzar su preparación.
- `admin-platos` lista los platos y ofrece acceso a edición o eliminación.
- `plato-form` crea o edita un plato con sus datos, categoría, precio e imagen.
- `admin-categorias` permite crear, editar y eliminar categorías.
- `admin-mesas` crea, lista, elimina mesas y muestra su código QR.
- `admin-usuarios` crea, edita y activa o desactiva usuarios.
- `reporte` consulta el reporte del día y muestra pedidos por estado.
