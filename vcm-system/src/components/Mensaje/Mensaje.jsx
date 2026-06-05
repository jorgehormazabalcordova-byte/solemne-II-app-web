import React, { useEffect, useRef } from 'react'
import './Mensaje.scss'

/**
 * <Mensaje />
 * Componente reutilizable para mensajes de confirmación o error.
 *
 * Props:
 *   tipo  — 'exito' | 'error'
 *   texto — string con el mensaje a mostrar
 *   onCerrar — callback opcional para cerrar el mensaje
 */
export default function Mensaje({ tipo = 'exito', texto = '', onCerrar }) {
  const mensajeRef = useRef(null)

  // Mover el foco al mensaje al montarse (accesibilidad)
  useEffect(() => {
    if (mensajeRef.current) {
      mensajeRef.current.focus()
    }
  }, [])

  const iconos = {
    exito: '✓',
    error: '✕',
  }

  const rolesAlerta = {
    exito: 'status',
    error: 'alert',
  }

  return (
    <div
      ref={mensajeRef}
      className={`mensaje mensaje--${tipo}`}
      role={rolesAlerta[tipo]}
      aria-live={tipo === 'error' ? 'assertive' : 'polite'}
      aria-atomic="true"
      tabIndex={-1}
    >
      <span className="mensaje__icono" aria-hidden="true">
        {iconos[tipo]}
      </span>

      <p className="mensaje__texto">{texto}</p>

      {onCerrar && (
        <button
          className="mensaje__cerrar"
          onClick={onCerrar}
          aria-label="Cerrar mensaje"
          type="button"
        >
          ×
        </button>
      )}
    </div>
  )
}
