"use client"

import { useState, useEffect } from "react"
import { obtenerPublicaciones } from "../utils/auth"
import { publicaciones as publicacionesIniciales } from "../data/publicaciones"
import TruequeCard from "../components/TruequeCard"

function Home() {
  const [publicaciones, setPublicaciones] = useState([])

  useEffect(() => {
    const publicacionesGuardadas = obtenerPublicaciones()

    const todasPublicaciones = [...publicacionesGuardadas, ...publicacionesIniciales]

    setPublicaciones(todasPublicaciones)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Publicaciones Disponibles</h1>

      {publicaciones.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No hay publicaciones disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publicaciones.map((pub) => (
            <TruequeCard key={pub.id} publicacion={pub} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Home
