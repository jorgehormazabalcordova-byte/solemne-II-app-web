import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MenuNav from './components/MenuNav/MenuNav.jsx'
import Homepage from './pages/Homepage/Homepage.jsx'
import Contacto from './pages/Contacto/Contacto.jsx'
import Materiales from './pages/Materiales/Materiales.jsx'
import MaterialDetalle from './pages/Materiales/MaterialDetalle.jsx'

const navLinks = [
  { label: 'Inicio', path: '/' },
  { label: 'Materiales', path: '/materiales' },
  { label: 'Contacto', path: '/contacto' },
]

function AppLayout() {
  return (
    <div className="app-layout">
      <header className="app-header" role="banner">
        <div className="app-header__brand">
          <span className="app-header__logo" aria-hidden="true">◈</span>
          <span className="app-header__title">Sistema VCM</span>
        </div>
        <MenuNav links={navLinks} />
      </header>

      <div className="app-grid">
        <main className="app-main" id="main-content" role="main">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/materiales" element={<Materiales />} />
            <Route path="/materiales/:id" element={<MaterialDetalle />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={
              <section className="not-found">
                <h1>404</h1>
                <p>Página no encontrada.</p>
              </section>
            } />
          </Routes>
        </main>

        <aside className="app-aside" aria-label="Panel lateral">
          <div className="aside-widget">
            <h2 className="aside-widget__title">Estado del Sistema</h2>
            <ul className="aside-widget__list" role="list">
              <li><span className="status-dot status-dot--ok" aria-hidden="true"></span>Base de datos <strong>Activa</strong></li>
              <li><span className="status-dot status-dot--ok" aria-hidden="true"></span>API REST <strong>Activa</strong></li>
              <li><span className="status-dot status-dot--warn" aria-hidden="true"></span>Sync <strong>En pausa</strong></li>
              <li><span className="status-dot status-dot--ok" aria-hidden="true"></span>Reportes <strong>Activos</strong></li>
            </ul>
          </div>
          <div className="aside-widget aside-widget--accent">
            <h2 className="aside-widget__title">Acceso Rápido</h2>
            <nav aria-label="Accesos directos">
              <ul className="aside-widget__quick" role="list">
                <li><a href="/materiales">→ Ver Materiales</a></li>
                <li><a href="/materiales">→ Nuevo Ingreso</a></li>
                <li><a href="/contacto">→ Soporte</a></li>
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      <footer className="app-footer" role="contentinfo">
        <p>© {new Date().getFullYear()} Sistema VCM — Proyecto Universitario</p>
        <p className="app-footer__sub">Desarrollado con React · SCSS · HTML5 semántico</p>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
