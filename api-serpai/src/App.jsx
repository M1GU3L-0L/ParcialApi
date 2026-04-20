import { useState } from 'react'
import Header from './components/Header.jsx'
import ImagenPrincipial from './components/ImagenPrincipal.jsx'
import Galeria from './components/Galeria.jsx'
import './App.css'

function App() {
  const [arregloImagenes, setArregloImagenes] = useState([])
  const [pagina, setPagina] = useState(1)
  const [palabra, setPalabra] = useState("")
  const [indexImagen, setIndexImagen] = useState(0)
  const propsGeneral = {
    palabra, 
    setPalabra,
    arregloImagenes,
    setArregloImagenes,
    pagina,
    setPagina,
    indexImagen,
    setIndexImagen
  }
  return (
    <>
      <Header {...propsGeneral} />
      <div className="Resultados">
        <ImagenPrincipial {...propsGeneral} />
        <Galeria {...propsGeneral} />
        </div>
    </>
  )
}
export default App
