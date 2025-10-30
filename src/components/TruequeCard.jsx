import { MapPin, Calendar } from "lucide-react"
import { useNavigate } from "react-router-dom"

function TruequeCard({ publicacion }) {
  const navigate = useNavigate()

  const handleVerDetalles = () => {
    navigate(`/publicacion/${publicacion.id}`)
  }
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <img
        src={publicacion.imagen || "/placeholder.svg"}
        alt={publicacion.titulo}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.src = "https://placehold.co/600x400?text=Imagen+no+disponible"
        }}
      />

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{publicacion.titulo}</h3>

        <p className="text-gray-600 mb-4 line-clamp-2">{publicacion.descripcion}</p>

        <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full mb-3">
          {publicacion.categoria}
        </span>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin size={16} />
            <span>{publicacion.ubicacion}</span>
          </div>

          <div className="flex items-center gap-1">
            <Calendar size={16} />
            <span>{publicacion.fechaPublicacion}</span>
          </div>
        </div>

        <button 
          onClick={handleVerDetalles}
          className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Ver detalles
        </button>
      </div>
    </div>
  )
}

export default TruequeCard
