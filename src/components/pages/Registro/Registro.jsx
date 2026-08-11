import React from 'react'

export function Registro() {
  return (
    <div className="container mt-4">
      <h1 className="mb-4">Registro</h1>

      <form>
        <div className="mb-3">
          <label className="form-label">Nombres</label>
          <input type="text" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input type="email" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input type="password" className="form-control"/>
        </div>

        <div className="mb-3">
          <label className="form-label">Rol</label>
          <select className="form-select">
            <option>Usuario</option>
            <option>Admin</option>
          </select>
        </div>

        <button type="button" className="btn btn-primary">
          Registrar
        </button>
      </form>
    </div>
  )
}