import { useState, useEffect } from 'react'  // Agrega useEffect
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

  // Función para buscar vía backend proxy
  // ... mismo hasta buscarProductos
const buscarProductos = async (query, page) => {
  setLoading(true);
  try {
    const params = new URLSearchParams({ palabra: query, pagina: page });
    // Cambia puerto: backend en 3001
    const response = await fetch(`http://localhost:3001/api/amazon/search?${params}`);
    if (!response.ok) throw new Error(`Error ${response.status}`);
    const data = await response.json();
    setArregloProductos(data.organic_results || []);
  } catch (error) {
    console.error('Error:', error);
    setArregloProductos([]);
  }
  setLoading(false);
};

  // Dispara búsqueda al cambiar palabra
  useEffect(() => {
    if (palabra) {
      setPagina(1);
      buscarProductos(palabra, 1);
    }
  }, [palabra]);

  // Para paginación
  useEffect(() => {
    if (palabra && pagina > 1) {
      buscarProductos(palabra, pagina);
    }
  }, [pagina]);

  const propsGeneral = {
    palabra, 
    setPalabra,
    arregloProductos,
    setArregloProductos,
    pagina,
    setPagina,
    indexProducto,
    setIndexProducto,
    loading  // Útil para loaders en componentes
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