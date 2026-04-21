import Boton from "./ui/Boton.jsx";

function Galeria({ arregloProductos, setIndexProducto, pagina, setPagina }) {

  const productos = Array.isArray(arregloProductos) ? arregloProductos : [];

  const tamañoGaleria = 9;
  const totalPaginas = Math.ceil(productos.length / tamañoGaleria);

  const indexInitial = (pagina - 1) * tamañoGaleria;
  const indexFinal = indexInitial + tamañoGaleria;

  const productosMostrados = productos.slice(indexInitial, indexFinal);

  if (productos.length === 0) {
    return <p style={{ color: "white" }}>No hay productos</p>;
  }

  return (
    <>
      <div className="grid">
        {productosMostrados.map((producto, index) => (
          <div
            key={index}
            className="mini-card"
            onClick={() => setIndexProducto(indexInitial + index)}
          >
            <img src={producto.thumbnail} alt={producto.title} />
          </div>
        ))}
      </div>

      <div className="paginacion">
        {Array.from({ length: totalPaginas }, (_, index) => (
          <Boton
            key={index}
            onClick={() => setPagina(index + 1)}
            texto={index + 1}
          />
        ))}
      </div>
    </>
  );
}

export default Galeria;