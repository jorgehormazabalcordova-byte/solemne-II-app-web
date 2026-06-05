import React from 'react'
import { Link } from 'react-router-dom'
import './MaterialCard.scss'

/**
 * <MaterialCard />
 * Renderiza dinámicamente cada tarjeta de material.
 *
 * Props:
 *   id              — identificador único
 *   nombre          — nombre del material
 *   codigo          — código VCM del material
 *   estado          — 'activo' | 'critico' | 'agotado'
 *   cantidad        — número de unidades
 *   unidad          — unidad de medida (kg, litros, etc.)
 *   categoria       — categoría del material
 *   proveedor       — nombre del proveedor
 *   precio_unitario — precio por unidad en CLP
 *   imagen          — URL de imagen (o null para placeholder)
 */
export default function MaterialCard({
  id,
  nombre,
  codigo,
  estado,
  cantidad,
  unidad,
  categoria,
  proveedor,
  precio_unitario,
  imagen,
}) {
  const etiquetasEstado = {
    activo:  { label: 'Activo',   clase: 'activo' },
    critico: { label: 'Crítico',  clase: 'critico' },
    agotado: { label: 'Agotado',  clase: 'agotado' },
  }

  const estadoInfo = etiquetasEstado[estado] || etiquetasEstado.activo

  const formatearPrecio = (precio) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(precio)

  // Iniciales para el placeholder de imagen
  const iniciales = nombre
    .split(' ')
    .slice(0, 2)
    .map(p => p[0])
    .join('')
    .toUpperCase()

  return (
    <article className={`material-card material-card--${estadoInfo.clase}`} aria-label={`Material: ${nombre}`}>
      {/* Imagen / Placeholder */}
      <div className="material-card__imagen" aria-hidden="true">
        {imagen ? (
          <img
            src={imagen}
            alt={`Imagen del material ${nombre}`}
            className="material-card__img"
            loading="lazy"
          />
        ) : (
          <div className="material-card__placeholder" aria-hidden="true">
            {iniciales}
          </div>
        )}
      </div>

      {/* Badge de estado */}
      <span className={`material-card__estado material-card__estado--${estadoInfo.clase}`}>
        {estadoInfo.label}
      </span>

      {/* Contenido */}
      <div className="material-card__body">
        <p className="material-card__codigo">{codigo}</p>
        <h3 className="material-card__nombre">{nombre}</h3>
        <p className="material-card__categoria">{categoria}</p>

        <dl className="material-card__datos">
          <div className="material-card__dato">
            <dt>Cantidad</dt>
            <dd>{cantidad} {unidad}</dd>
          </div>
          <div className="material-card__dato">
            <dt>Precio</dt>
            <dd>{formatearPrecio(precio_unitario)}</dd>
          </div>
          <div className="material-card__dato material-card__dato--full">
            <dt>Proveedor</dt>
            <dd>{proveedor}</dd>
          </div>
        </dl>
      </div>

      {/* Acción */}
      <div className="material-card__footer">
        <Link
          to={`/materiales/${id}`}
          className="material-card__btn"
          aria-label={`Ver detalle de ${nombre}`}
        >
          Ver detalle →
        </Link>
      </div>
    </article>
  )
}
