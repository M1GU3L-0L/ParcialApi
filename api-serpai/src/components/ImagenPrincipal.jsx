import Boton from "./ui/Boton.jsx";

function ImagenPrincipal({arregloProductos, indexProducto, setIndexProducto, loading}) {
    const productoActual = arregloProductos[indexProducto];  // Safe access

    const Anterior = () => {
        if (indexProducto > 0) { 
            setIndexProducto(indexProducto - 1);
        } else {
            setIndexProducto(arregloProductos.length - 1);
        }
    };
    const Siguiente = () => {
        if (indexProducto < arregloProductos.length - 1) {
            setIndexProducto(indexProducto + 1);
        } else {
            setIndexProducto(0);
        }
    };

    if (loading) return <p>Cargando productos...</p>;
    if (!arregloProductos.length) return <p>No se han encontrado productos</p>;
    if (!productoActual) return <p>Producto no disponible</p>;

    return ( 
        <>
            <a className="ImagenPrincipal" target="_blank" rel="noopener noreferrer"
               href={productoActual.link}  // Link al producto
            >
                <img 
                    src={productoActual.thumbnail || 'https://via.placeholder.com/400x300?text=No+Imagen'} 
                    alt={productoActual.title || 'Producto'} 
                />
            </a>
            <div className="infoImagen">
                <span>{productoActual.title}</span>
                <span>{productoActual.price}</span> 
                <h3>{productoActual.title}</h3>
            </div>
            <Boton onClick={Anterior} texto="Anterior" />
            <Boton onClick={Siguiente} texto="Siguiente" />  {/* Fix: texto */}
        </>
    );
}

export default ImagenPrincipal;