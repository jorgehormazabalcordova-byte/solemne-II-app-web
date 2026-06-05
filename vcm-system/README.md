# Sistema VCM — Frontend React

Proyecto universitario Solemne 2 — Interfaz Frontend del Sistema VCM (Gestión de Ciclo de Vida de Materiales).

## Stack tecnológico

- **React 18** + Vite
- **React Router DOM v6** (enrutamiento SPA)
- **SCSS** con arquitectura modular (partials, variables, mixins, anidamiento)
- **HTML5 semántico** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- **CSS Grid** para layout principal + **Flexbox** para menú y tarjetas
- Responsive: Móvil (<768px), Tablet (768–1023px), Escritorio (>1024px)
- Accesibilidad WCAG 2.1 AA

## Requisitos

- Node.js ≥ 18
- npm ≥ 9

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. El proyecto estará disponible en http://localhost:5173
```

## Estructura del proyecto

```
src/
├── components/
│   ├── MenuNav/
│   │   ├── MenuNav.jsx       # Navbar con props: links[]
│   │   └── MenuNav.scss
│   ├── Mensaje/
│   │   ├── Mensaje.jsx       # Props: tipo ('exito'|'error'), texto
│   │   └── Mensaje.scss
│   └── MaterialCard/
│       ├── MaterialCard.jsx  # Props: nombre, codigo, estado, cantidad, imagen
│       └── MaterialCard.scss
├── pages/
│   ├── Homepage/
│   │   ├── Homepage.jsx      # Ruta: /
│   │   └── Homepage.scss
│   ├── Contacto/
│   │   ├── Contacto.jsx      # Ruta: /contacto
│   │   └── Contacto.scss
│   └── Materiales/
│       ├── Materiales.jsx    # Ruta: /materiales
│       ├── MaterialDetalle.jsx  # Ruta: /materiales/:id
│       └── Materiales.scss
├── data/
│   └── materiales.js         # Datos estáticos (RF-05)
├── styles/
│   ├── partials/
│   │   ├── _variables.scss   # Colores, tipografías, espaciados
│   │   ├── _mixins.scss      # Botones, tarjetas, formularios, media queries
│   │   ├── _reset.scss       # Reset CSS base
│   │   └── _layout.scss      # Grid principal de la aplicación
│   └── main.scss             # Entry point SCSS, importa todos los partials
├── App.jsx                   # Router + Layout global
└── main.jsx                  # ReactDOM entry point
```

## Rutas disponibles

| Ruta               | Componente         | Descripción                        |
|--------------------|--------------------|------------------------------------|
| `/`                | Homepage           | Bienvenida + estadísticas          |
| `/materiales`      | Materiales         | Listado con filtros                |
| `/materiales/:id`  | MaterialDetalle    | Detalle + edición de material      |
| `/contacto`        | Contacto           | Formulario de contacto             |

## Componentes reutilizables

### `<MenuNav links={[]} />`
```jsx
<MenuNav links={[
  { label: 'Inicio', path: '/' },
  { label: 'Materiales', path: '/materiales' },
  { label: 'Contacto', path: '/contacto' },
]} />
```

### `<Mensaje tipo="exito" texto="..." onCerrar={fn} />`
```jsx
<Mensaje tipo="exito" texto="Operación exitosa" onCerrar={() => setMsg(null)} />
<Mensaje tipo="error" texto="Ha ocurrido un error" />
```

### `<MaterialCard nombre="..." codigo="..." estado="activo" cantidad={100} />`
Ver `src/data/materiales.js` para todas las props.

## Hooks utilizados

| Hook       | Uso                                                   |
|------------|-------------------------------------------------------|
| useState   | Estado de formularios, filtros, mensajes de feedback  |
| useEffect  | Cambio de `document.title` en cada página             |
| useParams  | Obtención del `id` en la ruta `/materiales/:id`       |
