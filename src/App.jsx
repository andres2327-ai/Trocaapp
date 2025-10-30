import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'

import Home from './pages/Home'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Publicar from './pages/Publicar'
import DetallePublicacion from './components/DetallePublicacion'

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/publicar" element={<Publicar />} />
          <Route path="/publicacion/:id" element={<DetallePublicacion />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App