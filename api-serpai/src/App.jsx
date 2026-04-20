import { useState } from 'react'
import Header from './components/Header.jsx'
import ImagenPrincipial from './components/ImagenPrincipal.jsx'
import Galeria from './components/Galeria.jsx'
import './App.css'

function App() {
  const [arregloProductos, setArregloProductos] = useState([])
  const [pagina, setPagina] = useState(1)
  const [palabra, setPalabra] = useState("")
  const [indexProducto, setIndexProducto] = useState(0)
  const [loading, setLoading] = useState(false)

  const buscarProductos = async (query, page) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ palabra: query, pagina: page });
      const response = await fetch(`http://localhost:3001/api/amazon/search?${params}`);
      if (!response.ok) throw new Error(`Error ${response.status}`);
      const data = await response.json();
      setArregloProductos(data || []);
    } catch (error) {
      console.error('Error:', error);
      setArregloProductos([]);
    }
    setLoading(false);
  };

  const handleBuscar = () => {
    if (!palabra.trim()) return;
    setPagina(1);
    buscarProductos(palabra, 1);
  };

  const propsGeneral = {
    palabra, setPalabra, arregloProductos, setArregloProductos,
    pagina, setPagina, indexProducto, setIndexProducto,
    loading,
    onBuscar: handleBuscar  // Header la usa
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