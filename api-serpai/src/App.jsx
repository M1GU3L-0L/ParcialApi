import { useState } from "react";
import Header from "./components/Header";
import Galeria from "./components/Galeria";
import ImagenPrincipal from "./components/ImagenPrincipal";
import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [palabra, setPalabra] = useState("");
  const [loading, setLoading] = useState(false);
  const [indexProducto, setIndexProducto] = useState(0);
  const [pagina, setPagina] = useState(1);

  const buscar = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `http://localhost:3001/api/amazon/search?palabra=${palabra}`
      );

      const data = await res.json();

      console.log("DATA:", data);

      setProductos(Array.isArray(data) ? data : []);
      setIndexProducto(0);
      setPagina(1);

    } catch (error) {
      console.error(error);
      setProductos([]);
    } finally {
      setLoading(false);
    }
  };

  const productoSeleccionado = productos[indexProducto];

  return (
    <div className="app">
      <Header
        palabra={palabra}
        setPalabra={setPalabra}
        onBuscar={buscar}
        loading={loading}
      />

      <div className="contenido">
        <ImagenPrincipal producto={productoSeleccionado} />

        <Galeria
          arregloProductos={productos}
          setIndexProducto={setIndexProducto}
          pagina={pagina}
          setPagina={setPagina}
        />
      </div>
    </div>
  );
}

export default App;