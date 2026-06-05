import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './MenuNav.scss'

/**
 * <MenuNav />
 * Barra de navegación principal.
 *
 * Props:
 *   links — array de objetos { label: string, path: string }
 */
export default function MenuNav({ links = [] }) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const toggleMenu = () => setMenuAbierto(prev => !prev)
  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <nav className="menu-nav" aria-label="Navegación principal">
      {/* Botón hamburguesa para móvil */}
      <button
        className={`menu-nav__toggle ${menuAbierto ? 'menu-nav__toggle--open' : ''}`}
        onClick={toggleMenu}
        aria-expanded={menuAbierto}
        aria-controls="menu-nav-list"
        aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>

      {/* Lista de enlaces — Flexbox obligatorio */}
      <ul
        id="menu-nav-list"
        className={`menu-nav__list ${menuAbierto ? 'menu-nav__list--open' : ''}`}
        role="list"
      >
        {links.map(({ label, path }) => (
          <li key={path} className="menu-nav__item">
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `menu-nav__link ${isActive ? 'menu-nav__link--active' : ''}`
              }
              onClick={cerrarMenu}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
