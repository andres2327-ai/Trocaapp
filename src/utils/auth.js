// Funciones auxiliares para manejar autenticación

// Obtener el usuario actualmente logueado
export const obtenerUsuarioActual = () => {
  const usuarioString = localStorage.getItem("usuarioActual")
  if (!usuarioString) return null

  try {
    return JSON.parse(usuarioString)
  } catch (error) {
    console.error("Error al parsear usuario:", error)
    return null
  }
}

// Verificar si hay un usuario logueado
export const estaLogueado = () => {
  return obtenerUsuarioActual() !== null
}

// Cerrar sesión
export const cerrarSesion = () => {
  localStorage.removeItem("usuarioActual")
  notificarCambioSesion() // Notificar cambio de sesión
}

// Obtener todas las publicaciones
export const obtenerPublicaciones = () => {
  const publicacionesString = localStorage.getItem("publicaciones")
  if (!publicacionesString) return []

  try {
    return JSON.parse(publicacionesString)
  } catch (error) {
    console.error("Error al parsear publicaciones:", error)
    return []
  }
}

// Guardar una nueva publicación
export const guardarPublicacion = (publicacion) => {
  const publicaciones = obtenerPublicaciones()
  const nuevaPublicacion = {
    ...publicacion,
    id: Date.now(),
    fechaPublicacion: new Date().toLocaleDateString("es-ES"),
  }

  publicaciones.unshift(nuevaPublicacion) // Agregar al inicio
  localStorage.setItem("publicaciones", JSON.stringify(publicaciones))

  return nuevaPublicacion
}

// Notificar cambio de sesión
export const notificarCambioSesion = () => {
  window.dispatchEvent(new Event("sesionCambiada"))
}
