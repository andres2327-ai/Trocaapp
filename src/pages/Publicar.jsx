"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Upload, AlertCircle, CheckCircle } from "lucide-react"
import { obtenerUsuarioActual, guardarPublicacion } from "../utils/auth"

function Publicar() {
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState(null)

  const [titulo, setTitulo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [categoria, setCategoria] = useState("")
  const [ubicacion, setUbicacion] = useState("")
  const [imagen, setImagen] = useState("")

  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const usuarioActual = obtenerUsuarioActual()
    if (!usuarioActual) {
      navigate("/login")
    } else {
      setUsuario(usuarioActual)
    }
  }, [navigate])

  const categorias = ["Deportes", "Electrónica", "Hogar", "Libros", "Música", "Ropa", "Juguetes", "Otros"]

  const validarFormulario = () => {
    const nuevosErrores = {}

    if (!titulo.trim()) {
      nuevosErrores.titulo = "El título es obligatorio"
    } else if (titulo.trim().length < 5) {
      nuevosErrores.titulo = "El título debe tener al menos 5 caracteres"
    }

    if (!descripcion.trim()) {
      nuevosErrores.descripcion = "La descripción es obligatoria"
    } else if (descripcion.trim().length < 20) {
      nuevosErrores.descripcion = "La descripción debe tener al menos 20 caracteres"
    }

    if (!categoria) {
      nuevosErrores.categoria = "Debes seleccionar una categoría"
    }

    if (!ubicacion.trim()) {
      nuevosErrores.ubicacion = "La ubicación es obligatoria"
    }

    if (!imagen.trim()) {
      nuevosErrores.imagen = "Debes proporcionar una URL de imagen"
    }

    setErrors(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validarFormulario()) {
      return
    }

    const nuevaPublicacion = {
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      categoria,
      ubicacion: ubicacion.trim(),
      imagen: imagen.trim(),
      usuario: usuario.nombre,
      usuarioId: usuario.id,
    }

    guardarPublicacion(nuevaPublicacion)

    setSuccess(true)

    setTitulo("")
    setDescripcion("")
    setCategoria("")
    setUbicacion("")
    setImagen("")
    setErrors({})

    setTimeout(() => {
      navigate("/")
    }, 2000)
  }

  if (!usuario) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Publicar Nuevo Trueque</h2>
          <p className="text-gray-600 mb-8">Completa el formulario para publicar tu objeto</p>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-green-800 font-medium">¡Publicación creada exitosamente!</p>
                <p className="text-green-700 text-sm">Serás redirigido a la página principal...</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
                Título *
              </label>
              <input
                id="titulo"
                type="text"
                placeholder="Ej: Bicicleta de montaña en excelente estado"
                value={titulo}
                onChange={(e) => {
                  setTitulo(e.target.value)
                  if (errors.titulo) setErrors({ ...errors, titulo: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.titulo ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.titulo && (
                <div className="mt-2 flex items-start gap-2">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-red-500 text-sm">{errors.titulo}</p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción *
              </label>
              <textarea
                id="descripcion"
                rows="4"
                placeholder="Describe tu objeto en detalle: estado, características, etc."
                value={descripcion}
                onChange={(e) => {
                  setDescripcion(e.target.value)
                  if (errors.descripcion) setErrors({ ...errors, descripcion: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                  errors.descripcion ? "border-red-500" : "border-gray-300"
                }`}
              />
              <p className="text-xs text-gray-500 mt-1">{descripcion.length}/200 caracteres</p>
              {errors.descripcion && (
                <div className="mt-2 flex items-start gap-2">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-red-500 text-sm">{errors.descripcion}</p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="categoria" className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                id="categoria"
                value={categoria}
                onChange={(e) => {
                  setCategoria(e.target.value)
                  if (errors.categoria) setErrors({ ...errors, categoria: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.categoria ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Selecciona una categoría</option>
                {categorias.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.categoria && (
                <div className="mt-2 flex items-start gap-2">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-red-500 text-sm">{errors.categoria}</p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="ubicacion" className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación *
              </label>
              <input
                id="ubicacion"
                type="text"
                placeholder="Ej: Ciudad de México, CDMX"
                value={ubicacion}
                onChange={(e) => {
                  setUbicacion(e.target.value)
                  if (errors.ubicacion) setErrors({ ...errors, ubicacion: "" })
                }}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.ubicacion ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.ubicacion && (
                <div className="mt-2 flex items-start gap-2">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-red-500 text-sm">{errors.ubicacion}</p>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="imagen" className="block text-sm font-medium text-gray-700 mb-2">
                URL de Imagen *
              </label>
              <div className="flex gap-2">
                <input
                  id="imagen"
                  type="url"
                  placeholder="https://ejemplo.com/imagen.jpg"
                  value={imagen}
                  onChange={(e) => {
                    setImagen(e.target.value)
                    if (errors.imagen) setErrors({ ...errors, imagen: "" })
                  }}
                  className={`flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.imagen ? "border-red-500" : "border-gray-300"
                  }`}
                />
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center gap-2"
                >
                  <Upload size={20} />
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">Pega la URL de una imagen o usa un servicio como Imgur</p>
              {errors.imagen && (
                <div className="mt-2 flex items-start gap-2">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
                  <p className="text-red-500 text-sm">{errors.imagen}</p>
                </div>
              )}
              {imagen && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
                  <img
                    src={imagen || "/placeholder.svg"}
                    alt="Vista previa"
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      e.target.src = "https://placehold.co/600x400?text=Imagen+no+disponible"
                    }}
                  />
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
            >
              Publicar Trueque
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Publicar
