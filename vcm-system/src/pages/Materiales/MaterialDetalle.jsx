import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import Mensaje from '../../components/Mensaje/Mensaje.jsx'
import { materiales } from '../../data/materiales.js'
import './Materiales.scss'

/**
 * MaterialDetalle
 * Vista de detalle de un material seleccionado.
 * Usa useParams para obtener el id de la URL.
 * Incluye formulario de actualización con validación visual.
 */
export default function MaterialDetalle() {
  const { id }     = useParams()
  const navigate   = useNavigate()
  const material   = materiales.find(m => m.id === Number(id))

  const [modoEdicion, setModoEdicion] = useState(false)
  const [formData, setFormData]       = useState(null)
  const [errores, setErrores]         = useState({})
  const [mensaje, setMensaje]         = useState(null)

  useEffect(() => {
    if (material) {
      document.title = `${material.nombre} — Sistema VCM`
      setFormData({
        nombre:          material.nombre,
        cantidad:        material.cantidad,
        ubicacion:       material.ubicacion,
        proveedor:       material.proveedor,
        precio_unitario: material.precio_unitario,
      })
    } else {
      document.title = 'Material no encontrado — Sistema VCM'
    }
    return () => { document.title = 'Sistema VCM' }
  }, [material])

  if (!material) {
    return (
      <section className="detalle-error">
        <h1>Material no encontrado</h1>
        <p>El material con ID <strong>#{id}</strong> no existe en el sistema.</p>
        <Link to="/materiales" className="btn-volver">← Volver al listado</Link>
      </section>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validarForm = () => {
    const nuevos = {}
    if (!formData.nombre.trim()) nuevos.nombre = 'El nombre es obligatorio.'
    if (!formData.cantidad || Number(formData.cantidad) < 0) nuevos.cantidad = 'Ingresa una cantidad válida.'
    if (!formData.ubicacion.trim()) nuevos.ubicacion = 'La ubicación es obligatoria.'
    if (!formData.proveedor.trim()) nuevos.proveedor = 'El proveedor es obligatorio.'
    if (!formData.precio_unitario || Number(formData.precio_unitario) <= 0)
      nuevos.precio_unitario = 'Ingresa un precio válido.'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0
  }

  const handleGuardar = (e) => {
    e.preventDefault()
    if (!validarForm()) {
      setMensaje({ tipo: 'error', texto: 'Corrige los errores antes de guardar.' })
      return
    }
    // Simulación de guardado (datos estáticos)
    setModoEdicion(false)
    setMensaje({ tipo: 'exito', texto: 'Material actualizado correctamente en el sistema.' })
  }

  const estadoColores = {
    activo:  'success',
    critico: 'danger',
    agotado: 'muted',
  }

  const formatearPrecio = (precio) =>
    new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(precio)

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Ruta de navegación" className="breadcrumb">
        <ol className="breadcrumb__lista">
          <li><Link to="/">Inicio</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link to="/materiales">Materiales</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{material.codigo}</li>
        </ol>
      </nav>

      {/* Mensaje de feedback */}
      {mensaje && (
        <div className="detalle-mensaje">
          <Mensaje tipo={mensaje.tipo} texto={mensaje.texto} onCerrar={() => setMensaje(null)} />
        </div>
      )}

      <article className="detalle" aria-labelledby="detalle-titulo">
        {/* Cabecera */}
        <header className="detalle__header">
          <div className="detalle__identificacion">
            <p className="detalle__codigo">{material.codigo}</p>
            <h1 className="detalle__titulo" id="detalle-titulo">{material.nombre}</h1>
            <p className="detalle__categoria">{material.categoria}</p>
          </div>
          <div className="detalle__acciones">
            <span className={`detalle__estado detalle__estado--${estadoColores[material.estado]}`}>
              {material.estado}
            </span>
            <button
              className={`detalle__btn-editar ${modoEdicion ? 'detalle__btn-editar--activo' : ''}`}
              onClick={() => { setModoEdicion(!modoEdicion); setMensaje(null) }}
              aria-pressed={modoEdicion}
            >
              {modoEdicion ? '✕ Cancelar' : '✎ Editar'}
            </button>
            <button
              className="detalle__btn-volver"
              onClick={() => navigate(-1)}
            >
              ← Volver
            </button>
          </div>
        </header>

        <div className="detalle__cuerpo">
          {/* Vista de solo lectura */}
          {!modoEdicion && (
            <section className="detalle__info" aria-label="Información del material">
              <p className="detalle__descripcion">{material.descripcion}</p>

              <dl className="detalle__datos-grid">
                <div className="detalle__dato">
                  <dt>Cantidad en stock</dt>
                  <dd>{material.cantidad} {material.unidad}</dd>
                </div>
                <div className="detalle__dato">
                  <dt>Precio unitario</dt>
                  <dd>{formatearPrecio(material.precio_unitario)}</dd>
                </div>
                <div className="detalle__dato">
                  <dt>Ubicación</dt>
                  <dd>{material.ubicacion}</dd>
                </div>
                <div className="detalle__dato">
                  <dt>Proveedor</dt>
                  <dd>{material.proveedor}</dd>
                </div>
                <div className="detalle__dato">
                  <dt>Fecha de ingreso</dt>
                  <dd><time dateTime={material.fecha_ingreso}>{material.fecha_ingreso}</time></dd>
                </div>
                <div className="detalle__dato">
                  <dt>Estado crítico</dt>
                  <dd>{material.critico ? '⚠ Sí — requiere atención' : '✓ No'}</dd>
                </div>
              </dl>
            </section>
          )}

          {/* Formulario de edición */}
          {modoEdicion && formData && (
            <section className="detalle__form-seccion" aria-label="Formulario de actualización">
              <h2 className="detalle__form-titulo">Actualizar Material</h2>
              <form className="detalle__form" onSubmit={handleGuardar} noValidate>
                {[
                  { id: 'nombre', label: 'Nombre del material', type: 'text', placeholder: 'Nombre' },
                  { id: 'cantidad', label: 'Cantidad', type: 'number', placeholder: '0', min: '0' },
                  { id: 'ubicacion', label: 'Ubicación', type: 'text', placeholder: 'Bodega A – Estante N' },
                  { id: 'proveedor', label: 'Proveedor', type: 'text', placeholder: 'Nombre del proveedor' },
                  { id: 'precio_unitario', label: 'Precio unitario (CLP)', type: 'number', placeholder: '0', min: '1' },
                ].map(campo => (
                  <div key={campo.id} className={`form-grupo ${errores[campo.id] ? 'form-grupo--error' : ''}`}>
                    <label htmlFor={`edit-${campo.id}`} className="form-grupo__label">
                      {campo.label}
                      <span className="form-grupo__requerido" aria-label="campo obligatorio"> *</span>
                    </label>
                    <input
                      type={campo.type}
                      id={`edit-${campo.id}`}
                      name={campo.id}
                      value={formData[campo.id]}
                      onChange={handleChange}
                      className="form-grupo__input"
                      placeholder={campo.placeholder}
                      min={campo.min}
                      aria-required="true"
                      aria-invalid={!!errores[campo.id]}
                      aria-describedby={errores[campo.id] ? `error-edit-${campo.id}` : undefined}
                    />
                    {errores[campo.id] && (
                      <p className="form-grupo__error" id={`error-edit-${campo.id}`} role="alert">
                        {errores[campo.id]}
                      </p>
                    )}
                  </div>
                ))}

                <div className="form-acciones">
                  <button type="submit" className="form-btn-enviar">
                    Guardar cambios
                  </button>
                  <button
                    type="button"
                    className="form-btn-limpiar"
                    onClick={() => { setModoEdicion(false); setErrores({}) }}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </section>
          )}
        </div>
      </article>
    </>
  )
}
