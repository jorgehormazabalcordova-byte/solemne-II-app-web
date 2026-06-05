import React, { useState, useEffect } from 'react'
import MaterialCard from '../../components/MaterialCard/MaterialCard.jsx'
import Mensaje from '../../components/Mensaje/Mensaje.jsx'
import { materiales } from '../../data/materiales.js'
import './Materiales.scss'

/**
 * Materiales — Listado de materiales
 * RF-02: Lista materiales con MaterialCard.
 * Incluye filtrado reactivo con useState.
 */
export default function Materiales() {
  const [filtro, setFiltro]       = useState('todos')
  const [busqueda, setBusqueda]   = useState('')
  const [mensaje, setMensaje]     = useState(null)

  // useEffect para el título de la página
  useEffect(() => {
    document.title = 'Materiales — Sistema VCM'
    return () => { document.title = 'Sistema VCM' }
  }, [])

  // Filtrado reactivo
  const materialesFiltrados = materiales.filter(mat => {
    const coincideEstado = filtro === 'todos' || mat.estado === filtro || (filtro === 'critico' && mat.critico)
    const coincideBusqueda =
      busqueda === '' ||
      mat.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      mat.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
      mat.categoria.toLowerCase().includes(busqueda.toLowerCase())
    return coincideEstado && coincideBusqueda
  })

  const handleFiltro = (nuevoFiltro) => {
    setFiltro(nuevoFiltro)
    if (nuevoFiltro !== 'todos') {
      const cantidad = materiales.filter(m =>
        nuevoFiltro === 'critico' ? m.critico : m.estado === nuevoFiltro
      ).length
      setMensaje({
        tipo: cantidad > 0 ? 'exito' : 'error',
        texto: cantidad > 0
          ? `Se encontraron ${cantidad} materiales con estado "${nuevoFiltro}".`
          : `No hay materiales con estado "${nuevoFiltro}".`,
      })
    } else {
      setMensaje(null)
    }
  }

  const categorias = ['todos', 'activo', 'critico', 'agotado']

  return (
    <>
      {/* Encabezado */}
      <section className="page-header" aria-labelledby="materiales-titulo">
        <h1 className="page-header__titulo" id="materiales-titulo">
          Inventario de Materiales
        </h1>
        <p className="page-header__subtitulo">
          {materiales.length} materiales registrados en el sistema VCM.
        </p>
      </section>

      {/* Controles de filtrado */}
      <section className="materiales-controles" aria-label="Filtros y búsqueda">
        {/* Buscador */}
        <div className="materiales-busqueda">
          <label htmlFor="busqueda" className="sr-only">Buscar materiales</label>
          <input
            type="search"
            id="busqueda"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            placeholder="Buscar por nombre, código o categoría…"
            className="materiales-busqueda__input"
            aria-label="Buscar materiales"
          />
        </div>

        {/* Filtros por estado — Flexbox */}
        <div className="materiales-filtros" role="group" aria-label="Filtrar por estado">
          {categorias.map(cat => (
            <button
              key={cat}
              onClick={() => handleFiltro(cat)}
              className={`filtro-btn filtro-btn--${cat} ${filtro === cat ? 'filtro-btn--activo' : ''}`}
              aria-pressed={filtro === cat}
            >
              {cat === 'todos' ? 'Todos' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              <span className="filtro-btn__conteo">
                {cat === 'todos'
                  ? materiales.length
                  : cat === 'critico'
                  ? materiales.filter(m => m.critico).length
                  : materiales.filter(m => m.estado === cat).length
                }
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Mensaje de feedback */}
      {mensaje && (
        <div className="materiales-mensaje">
          <Mensaje
            tipo={mensaje.tipo}
            texto={mensaje.texto}
            onCerrar={() => setMensaje(null)}
          />
        </div>
      )}

      {/* Grid de tarjetas — Flexbox con wrap */}
      <section className="materiales-grid-section" aria-label="Listado de materiales">
        {materialesFiltrados.length > 0 ? (
          <div className="materiales-grid" role="list">
            {materialesFiltrados.map(mat => (
              <div key={mat.id} role="listitem">
                <MaterialCard {...mat} />
              </div>
            ))}
          </div>
        ) : (
          <div className="materiales-vacio" role="status">
            <p>No se encontraron materiales con los filtros aplicados.</p>
            <button
              className="materiales-vacio__reset"
              onClick={() => { setFiltro('todos'); setBusqueda('') }}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </section>
    </>
  )
}
