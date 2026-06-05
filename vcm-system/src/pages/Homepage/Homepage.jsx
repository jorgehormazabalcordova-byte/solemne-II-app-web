import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { estadisticas, materiales } from '../../data/materiales.js'
import './Homepage.scss'

/**
 * Homepage
 * Página de bienvenida del Sistema VCM.
 * RF-01: Muestra resumen estadístico estático.
 * Layout principal con CSS Grid.
 */
export default function Homepage() {
  // useEffect para cambiar el título de la página
  useEffect(() => {
    document.title = 'Inicio — Sistema VCM'
    return () => {
      document.title = 'Sistema VCM'
    }
  }, [])

  const formatearPrecio = (precio) =>
    new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(precio)

  const ultimosIngresos = materiales.slice(-3).reverse()

  return (
    <>
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-titulo">
        <div className="hero__contenido">
          <p className="hero__eyebrow">Sistema de Gestión</p>
          <h1 className="hero__titulo" id="hero-titulo">
            Control de Ciclo<br />
            <em>de Vida VCM</em>
          </h1>
          <p className="hero__descripcion">
            Plataforma centralizada para la gestión, trazabilidad y control
            de materiales industriales. Monitorea inventarios, detecta estados
            críticos y optimiza el ciclo de vida de tus recursos.
          </p>
          <div className="hero__acciones">
            <Link to="/materiales" className="hero__btn hero__btn--primary">
              Ver Materiales
            </Link>
            <Link to="/contacto" className="hero__btn hero__btn--secondary">
              Contacto
            </Link>
          </div>
        </div>
        <div className="hero__decoracion" aria-hidden="true">
          <div className="hero__orb hero__orb--1"></div>
          <div className="hero__orb hero__orb--2"></div>
          <div className="hero__orb hero__orb--3"></div>
          <div className="hero__codigo">
            <code>VCM::init()</code>
            <code>→ Sistema activo</code>
            <code>→ {estadisticas.total_materiales} materiales cargados</code>
            <code>⚠ {estadisticas.materiales_criticos} alertas críticas</code>
          </div>
        </div>
      </section>

      {/* Resumen estadístico — RF-01 */}
      <section className="estadisticas" aria-labelledby="estadisticas-titulo">
        <h2 className="estadisticas__titulo" id="estadisticas-titulo">
          Resumen del Inventario
        </h2>
        <p className="estadisticas__subtitulo">Datos actualizados al {estadisticas.ultimo_ingreso}</p>

        {/* CSS Grid para las tarjetas de métricas */}
        <div className="estadisticas__grid" role="list">
          <article className="stat-card stat-card--primary" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">◈</span>
            <strong className="stat-card__valor">{estadisticas.total_materiales}</strong>
            <p className="stat-card__label">Total Materiales</p>
          </article>

          <article className="stat-card stat-card--success" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">✓</span>
            <strong className="stat-card__valor">{estadisticas.materiales_activos}</strong>
            <p className="stat-card__label">Materiales Activos</p>
          </article>

          <article className="stat-card stat-card--danger" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">⚠</span>
            <strong className="stat-card__valor">{estadisticas.materiales_criticos}</strong>
            <p className="stat-card__label">Estado Crítico</p>
          </article>

          <article className="stat-card stat-card--warning" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">○</span>
            <strong className="stat-card__valor">{estadisticas.materiales_agotados}</strong>
            <p className="stat-card__label">Agotados</p>
          </article>

          <article className="stat-card stat-card--accent" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">$</span>
            <strong className="stat-card__valor stat-card__valor--sm">
              {formatearPrecio(estadisticas.valor_total_inventario)}
            </strong>
            <p className="stat-card__label">Valor Total Inventario</p>
          </article>

          <article className="stat-card stat-card--muted" role="listitem">
            <span className="stat-card__icono" aria-hidden="true">≡</span>
            <strong className="stat-card__valor">{estadisticas.categorias}</strong>
            <p className="stat-card__label">Categorías</p>
          </article>
        </div>
      </section>

      {/* Últimos ingresos */}
      <section className="ultimos-ingresos" aria-labelledby="ingresos-titulo">
        <h2 className="seccion-titulo" id="ingresos-titulo">Últimos Ingresos</h2>

        <ul className="ingresos-lista" role="list">
          {ultimosIngresos.map(mat => (
            <li key={mat.id} className="ingreso-item">
              <article className="ingreso-item__contenido">
                <div className="ingreso-item__info">
                  <p className="ingreso-item__codigo">{mat.codigo}</p>
                  <h3 className="ingreso-item__nombre">{mat.nombre}</h3>
                  <p className="ingreso-item__fecha">
                    <time dateTime={mat.fecha_ingreso}>{mat.fecha_ingreso}</time>
                  </p>
                </div>
                <div className="ingreso-item__meta">
                  <span
                    className={`ingreso-item__estado ingreso-item__estado--${mat.estado}`}
                  >
                    {mat.estado}
                  </span>
                  <Link to={`/materiales/${mat.id}`} className="ingreso-item__link">
                    Ver →
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="homepage__cta">
          <Link to="/materiales" className="cta-btn">
            Ver todos los materiales →
          </Link>
        </div>
      </section>

      {/* Sección informativa del sistema */}
      <section className="info-sistema" aria-labelledby="info-titulo">
        <h2 className="seccion-titulo" id="info-titulo">¿Qué es el Sistema VCM?</h2>

        <div className="info-sistema__grid">
          <article className="info-card">
            <span className="info-card__num" aria-hidden="true">01</span>
            <h3 className="info-card__titulo">Trazabilidad Total</h3>
            <p className="info-card__texto">
              Registro completo del ciclo de vida de cada material: desde su
              ingreso hasta su retiro o uso final.
            </p>
          </article>

          <article className="info-card">
            <span className="info-card__num" aria-hidden="true">02</span>
            <h3 className="info-card__titulo">Alertas Inteligentes</h3>
            <p className="info-card__texto">
              Detección automática de materiales en estado crítico o agotado
              para tomar decisiones a tiempo.
            </p>
          </article>

          <article className="info-card">
            <span className="info-card__num" aria-hidden="true">03</span>
            <h3 className="info-card__titulo">Gestión Centralizada</h3>
            <p className="info-card__texto">
              Panel único para administrar proveedores, categorías, ubicaciones
              y métricas del inventario.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
