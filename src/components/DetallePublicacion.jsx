import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { MapPin, Calendar, ArrowLeft, User, Tag, MessageCircle } from "lucide-react"
import { publicaciones as publicacionesIniciales } from "../data/publicaciones"
import { obtenerPublicaciones } from "../utils/auth"

function DetallePublicacion() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [publicacion, setPublicacion] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const publicacionesGuardadas = obtenerPublicaciones()
    const todasPublicaciones = [...publicacionesGuardadas, ...publicacionesIniciales]
    
    const publicacionEncontrada = todasPublicaciones.find(pub => pub.id.toString() === id)
    
    setPublicacion(publicacionEncontrada)
    setLoading(false)
  }, [id])

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!publicacion) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Publicación no encontrada</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Botón de regreso */}
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Volver a publicaciones
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Imagen principal */}
        <div className="relative">
          <img
            src={publicacion.imagen || "/placeholder.svg"}
            alt={publicacion.titulo}
            className="w-full h-96 object-cover"
            onError={(e) => {
              e.target.src = "https://placehold.co/800x600?text=Imagen+no+disponible"
            }}
          />
          <div className="absolute top-4 right-4">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              {publicacion.categoria}
            </span>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{publicacion.titulo}</h1>

          {/* Información básica */}
          <div className="flex flex-wrap gap-6 mb-6 text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>{publicacion.ubicacion}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <span>Publicado el {publicacion.fechaPublicacion}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={18} />
              <span>{publicacion.usuario || "Usuario Anónimo"}</span>
            </div>
          </div>

          {/* Descripción */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Descripción</h2>
            <p className="text-gray-700 leading-relaxed">{publicacion.descripcion}</p>
          </div>

          {/* Información adicional */}
          {(publicacion.estado || publicacion.intercambioPor) && (
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Detalles del artículo</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {publicacion.estado && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Estado</p>
                    <p className="font-medium text-gray-800">{publicacion.estado}</p>
                  </div>
                )}
                {publicacion.intercambioPor && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Acepta a cambio</p>
                    <p className="font-medium text-gray-800">{publicacion.intercambioPor}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex-1">
              <MessageCircle size={18} />
              Contactar para intercambio
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
              <Tag size={18} />
              Proponer intercambio
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetallePublicacion