"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { User, Mail, Lock, AlertCircle, CheckCircle } from "lucide-react"

function Registro() {
  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState("")

  const navigate = useNavigate()

  const validarEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const validarFormulario = () => {
    const nuevosErrores = {}

    if (!nombre.trim()) {
      nuevosErrores.nombre = "El nombre es obligatorio"
    } else if (nombre.trim().length < 3) {
      nuevosErrores.nombre = "El nombre debe tener al menos 3 caracteres"
    }

    if (!email.trim()) {
      nuevosErrores.email = "El email es obligatorio"
    } else if (!validarEmail(email)) {
      nuevosErrores.email = "El email no es válido"
    }

    if (!password) {
      nuevosErrores.password = "La contraseña es obligatoria"
    } else if (password.length < 6) {
      nuevosErrores.password = "La contraseña debe tener al menos 6 caracteres"
    }

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios") || "[]")
    const emailExiste = usuariosGuardados.some((user) => user.email === email.trim().toLowerCase())

    if (emailExiste) {
      nuevosErrores.email = "Este email ya está registrado"
    }

    setErrors(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSuccessMessage("")

    if (!validarFormulario()) {
      return
    }

    const nuevoUsuario = {
      id: Date.now(),
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      password: password,
      fechaRegistro: new Date().toISOString(),
    }

    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios") || "[]")
    usuariosGuardados.push(nuevoUsuario)
    localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados))

    console.log("Usuario registrado:", nuevoUsuario)

    setSuccessMessage("¡Cuenta creada exitosamente! Redirigiendo a login...")

    setNombre("")
    setEmail("")
    setPassword("")
    setErrors({})

    setTimeout(() => {
      navigate("/login")
    }, 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Crear Cuenta</h2>

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-green-800 text-sm">{successMessage}</p>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre Completo
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="text-gray-400" size={20} />
              </div>
              <input
                id="nombre"
                type="text"
                placeholder="Juan Pérez"
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value)
                  if (errors.nombre) {
                    setErrors({ ...errors, nombre: "" })
                  }
                }}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.nombre ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
            {errors.nombre && (
              <div className="mt-2 flex items-start gap-2">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                <p className="text-red-500 text-sm">{errors.nombre}</p>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="text-gray-400" size={20} />
              </div>
              <input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (errors.email) {
                    setErrors({ ...errors, email: "" })
                  }
                }}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.email ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
            {errors.email && (
              <div className="mt-2 flex items-start gap-2">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                <p className="text-red-500 text-sm">{errors.email}</p>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="text-gray-400" size={20} />
              </div>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (errors.password) {
                    setErrors({ ...errors, password: "" })
                  }
                }}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
            </div>
            {errors.password && (
              <div className="mt-2 flex items-start gap-2">
                <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                <p className="text-red-500 text-sm">{errors.password}</p>
              </div>
            )}
            {password && (
              <div className="mt-2">
                <div className="flex gap-1">
                  <div className={`h-1 flex-1 rounded ${password.length >= 2 ? "bg-red-500" : "bg-gray-200"}`}></div>
                  <div className={`h-1 flex-1 rounded ${password.length >= 4 ? "bg-yellow-500" : "bg-gray-200"}`}></div>
                  <div className={`h-1 flex-1 rounded ${password.length >= 6 ? "bg-green-500" : "bg-gray-200"}`}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {password.length < 6 ? `Faltan ${6 - password.length} caracteres` : "Contraseña segura"}
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Crear Cuenta
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Registro
