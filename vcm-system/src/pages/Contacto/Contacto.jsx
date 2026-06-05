import React, { useState, useEffect } from 'react'
import Mensaje from '../../components/Mensaje/Mensaje.jsx'
import './Contacto.scss'

const ESTADO_INICIAL = {
  nombre: '',
  correo: '',
  asunto: '',
  mensaje: '',
}

const ERRORES_INICIAL = {
  nombre: '',
  correo: '',
  asunto: '',
  mensaje: '',
}

/**
 * Contacto
 * Formulario de contacto controlado con useState.
 * RF-03: Muestra confirmación/error al enviar mediante <Mensaje />.
 */
export default function Contacto() {
  const [formulario, setFormulario] = useState(ESTADO_INICIAL)
  const [errores, setErrores]       = useState(ERRORES_INICIAL)
  const [enviando, setEnviando]     = useState(false)
  const [respuesta, setRespuesta]   = useState(null) // { tipo, texto }

  useEffect(() => {
    document.title = 'Contacto — Sistema VCM'
    return () => { document.title = 'Sistema VCM' }
  }, [])

  // Manejador genérico de cambios en inputs
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormulario(prev => ({ ...prev, [name]: value }))

    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Validación básica del formulario
  const validar = () => {
    const nuevosErrores = { ...ERRORES_INICIAL }
    let esValido = true

    if (!formulario.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio.'
      esValido = false
    } else if (formulario.nombre.trim().length < 3) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres.'
      esValido = false
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formulario.correo.trim()) {
      nuevosErrores.correo = 'El correo electrónico es obligatorio.'
      esValido = false
    } else if (!regexCorreo.test(formulario.correo)) {
      nuevosErrores.correo = 'Ingresa un correo electrónico válido.'
      esValido = false
    }

    if (!formulario.asunto.trim()) {
      nuevosErrores.asunto = 'El asunto es obligatorio.'
      esValido = false
    }

    if (!formulario.mensaje.trim()) {
      nuevosErrores.mensaje = 'El mensaje es obligatorio.'
      esValido = false
    } else if (formulario.mensaje.trim().length < 10) {
      nuevosErrores.mensaje = 'El mensaje debe tener al menos 10 caracteres.'
      esValido = false
    }

    setErrores(nuevosErrores)
    return esValido
  }

  // Envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault()
    setRespuesta(null)

    if (!validar()) {
      setRespuesta({
        tipo: 'error',
        texto: 'Por favor, corrige los errores del formulario antes de enviar.',
      })
      return
    }

    setEnviando(true)

    // Simulación de envío asíncrono (sin API externa)
    setTimeout(() => {
      setEnviando(false)
      setFormulario(ESTADO_INICIAL)
      setErrores(ERRORES_INICIAL)
      setRespuesta({
        tipo: 'exito',
        texto: `¡Mensaje enviado con éxito! Nos contactaremos con ${formulario.nombre} a la brevedad posible.`,
      })
    }, 1400)
  }

  const cerrarRespuesta = () => setRespuesta(null)

  return (
    <>
      {/* Encabezado de la página */}
      <section className="page-header" aria-labelledby="contacto-titulo">
        <h1 className="page-header__titulo" id="contacto-titulo">Contacto</h1>
        <p className="page-header__subtitulo">
          ¿Tienes preguntas sobre el sistema? Escríbenos y te responderemos a la brevedad.
        </p>
      </section>

      <div className="contacto-layout">
        {/* Formulario principal */}
        <section className="contacto-form-section" aria-labelledby="form-titulo">
          <h2 className="contacto-form-section__titulo" id="form-titulo">
            Envíanos un Mensaje
          </h2>

          {/* Mensaje de respuesta — Componente <Mensaje /> */}
          {respuesta && (
            <Mensaje
              tipo={respuesta.tipo}
              texto={respuesta.texto}
              onCerrar={cerrarRespuesta}
            />
          )}

          <form
            className="contacto-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Formulario de contacto"
          >
            {/* Campo Nombre */}
            <div className={`form-grupo ${errores.nombre ? 'form-grupo--error' : ''}`}>
              <label htmlFor="nombre" className="form-grupo__label">
                Nombre completo
                <span className="form-grupo__requerido" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formulario.nombre}
                onChange={handleChange}
                className="form-grupo__input"
                placeholder="Ej: Juan Pérez González"
                autoComplete="name"
                aria-required="true"
                aria-describedby={errores.nombre ? 'error-nombre' : undefined}
                aria-invalid={!!errores.nombre}
              />
              {errores.nombre && (
                <p className="form-grupo__error" id="error-nombre" role="alert">
                  {errores.nombre}
                </p>
              )}
            </div>

            {/* Campo Correo */}
            <div className={`form-grupo ${errores.correo ? 'form-grupo--error' : ''}`}>
              <label htmlFor="correo" className="form-grupo__label">
                Correo electrónico
                <span className="form-grupo__requerido" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formulario.correo}
                onChange={handleChange}
                className="form-grupo__input"
                placeholder="usuario@ejemplo.com"
                autoComplete="email"
                aria-required="true"
                aria-describedby={errores.correo ? 'error-correo' : undefined}
                aria-invalid={!!errores.correo}
              />
              {errores.correo && (
                <p className="form-grupo__error" id="error-correo" role="alert">
                  {errores.correo}
                </p>
              )}
            </div>

            {/* Campo Asunto */}
            <div className={`form-grupo ${errores.asunto ? 'form-grupo--error' : ''}`}>
              <label htmlFor="asunto" className="form-grupo__label">
                Asunto
                <span className="form-grupo__requerido" aria-label="campo obligatorio"> *</span>
              </label>
              <input
                type="text"
                id="asunto"
                name="asunto"
                value={formulario.asunto}
                onChange={handleChange}
                className="form-grupo__input"
                placeholder="Consulta sobre gestión de materiales"
                aria-required="true"
                aria-describedby={errores.asunto ? 'error-asunto' : undefined}
                aria-invalid={!!errores.asunto}
              />
              {errores.asunto && (
                <p className="form-grupo__error" id="error-asunto" role="alert">
                  {errores.asunto}
                </p>
              )}
            </div>

            {/* Campo Mensaje */}
            <div className={`form-grupo ${errores.mensaje ? 'form-grupo--error' : ''}`}>
              <label htmlFor="mensaje" className="form-grupo__label">
                Mensaje
                <span className="form-grupo__requerido" aria-label="campo obligatorio"> *</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                value={formulario.mensaje}
                onChange={handleChange}
                className="form-grupo__input form-grupo__textarea"
                placeholder="Describe tu consulta con el mayor detalle posible..."
                rows={5}
                aria-required="true"
                aria-describedby={errores.mensaje ? 'error-mensaje' : undefined}
                aria-invalid={!!errores.mensaje}
              />
              {errores.mensaje && (
                <p className="form-grupo__error" id="error-mensaje" role="alert">
                  {errores.mensaje}
                </p>
              )}
            </div>

            {/* Botón de envío */}
            <div className="form-acciones">
              <button
                type="submit"
                className="form-btn-enviar"
                disabled={enviando}
                aria-busy={enviando}
              >
                {enviando ? (
                  <>
                    <span className="form-btn-enviar__spinner" aria-hidden="true"></span>
                    Enviando…
                  </>
                ) : (
                  'Enviar Mensaje'
                )}
              </button>
              <button
                type="button"
                className="form-btn-limpiar"
                onClick={() => {
                  setFormulario(ESTADO_INICIAL)
                  setErrores(ERRORES_INICIAL)
                  setRespuesta(null)
                }}
              >
                Limpiar
              </button>
            </div>
          </form>
        </section>

        {/* Información de contacto */}
        <aside className="contacto-info" aria-label="Información de contacto">
          <div className="contacto-info__card">
            <h2 className="contacto-info__titulo">Información de Contacto</h2>
            <ul className="contacto-info__lista" role="list">
              <li className="contacto-info__item">
                <span className="contacto-info__icono" aria-hidden="true">✉</span>
                <div>
                  <strong>Correo</strong>
                  <a href="mailto:soporte@vcm.cl">soporte@vcm.cl</a>
                </div>
              </li>
              <li className="contacto-info__item">
                <span className="contacto-info__icono" aria-hidden="true">☎</span>
                <div>
                  <strong>Teléfono</strong>
                  <a href="tel:+56222334455">+56 2 2233 4455</a>
                </div>
              </li>
              <li className="contacto-info__item">
                <span className="contacto-info__icono" aria-hidden="true">◎</span>
                <div>
                  <strong>Dirección</strong>
                  <address>Av. Alameda 1234, Santiago, Chile</address>
                </div>
              </li>
              <li className="contacto-info__item">
                <span className="contacto-info__icono" aria-hidden="true">◷</span>
                <div>
                  <strong>Horario</strong>
                  <p>Lunes a viernes, 9:00 – 18:00 hrs.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="contacto-info__card contacto-info__card--faq">
            <h2 className="contacto-info__titulo">Preguntas Frecuentes</h2>
            <ul className="faq-lista" role="list">
              <li>¿Cómo registro un nuevo material?</li>
              <li>¿Cómo exporto el inventario?</li>
              <li>¿Qué significa estado crítico?</li>
              <li>¿Cómo agrego un proveedor?</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
