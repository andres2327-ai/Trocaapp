"use client"

import { Link, useNavigate } from "react-router-dom"
import { Home, LogIn, UserPlus, PlusCircle, User, LogOut } from "lucide-react"
import { useState, useEffect } from "react"
import { obtenerUsuarioActual, cerrarSesion } from "../utils/auth"

/*const handleClearStorage = () => {
    // Borra localStorage y sessionStorage
    localStorage.clear();
    sessionStorage.clear();

    // Opcional: mostrar una alerta o mensaje
    alert("Todos los datos almacenados localmente han sido borrados.");
  };
*/
function Header() {
  const [usuario, setUsuario] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const actualizarUsuario = () => {
      const usuarioActual = obtenerUsuarioActual()
      setUsuario(usuarioActual)
    }

    // Check on mount
    actualizarUsuario()

    // Listen for session changes
    window.addEventListener("sesionCambiada", actualizarUsuario)

    return () => {
      window.removeEventListener("sesionCambiada", actualizarUsuario)
    }
  }, [])

  const handleCerrarSesion = () => {
    cerrarSesion()
    setUsuario(null)
    navigate("/")
  }

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold hover:text-blue-200 transition-colors">
            TrocApp
          </Link>

          <div className="flex gap-4 items-center">

{
/*
            <button
            onClick={handleClearStorage}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4  py-2 rounded-2xl shadow-md transition-all"
            >
            Borrar datos locales
            </button>
*/
}


            <Link to="/" className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              <Home size={20} />
              <span>Inicio</span>
            </Link>

            {usuario ? (
              <>
                <Link
                  to="/publicar"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 transition-colors"
                >
                  <PlusCircle size={20} />
                  <span>Publicar</span>
                </Link>

                <div className="flex items-center gap-2 px-4 py-2 bg-blue-700 rounded-lg">
                  <User size={20} />
                  <span className="font-medium">{usuario.nombre}</span>
                </div>

                <button
                  onClick={handleCerrarSesion}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  <LogOut size={20} />
                  <span>Salir</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <LogIn size={20} />
                  <span>Login</span>
                </Link>

                <Link
                  to="/registro"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 transition-colors"
                >
                  <UserPlus size={20} />
                  <span>Registro</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
