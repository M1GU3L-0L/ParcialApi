import Boton from "./ui/Boton.jsx";
function Galeria({arregloProductos,  setIndexProducto, pagina, setPagina}) {

    const tamañoGaleria = 9;
    const totalPaginas = Math.ceil(arregloProductos.length / tamañoGaleria);
    const indexInitial = (pagina - 1) * tamañoGaleria;
    const indexFinal = Math.min(indexInitial + tamañoGaleria, arregloProductos.length-1);
    const productosMostrados = arregloProductos.slice(indexInitial, indexFinal );
    if (arregloProductos.length === 0) {
        return null;
    }
    return (
        <>
            <div className="Galeria">
                {productosMostrados.map((producto, index) => (
                    <img key={index} src={producto.thumbnail} alt={`${producto.title}`} onClick={() => setIndexProducto(indexInitial + index)} />
                ))}
            </div>
            <div className="Paginacion">
                {Array.from({ length: totalPaginas }, (_, index) => (
                    <Boton key={index} onClick={() => setPagina(index + 1)} texto={index + 1} />
                ))}
            </div>            

        </>
    );
}
export default Galeria;