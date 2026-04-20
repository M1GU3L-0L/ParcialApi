import Boton from "./ui/Boton.jsx";
function Galeria({arregloImagenes,  setIndexImagen, pagina, setPagina}) {

    const tamañoGaleria = 9;
    const totalPaginas = Math.ceil(arregloImagenes.length / tamañoGaleria);
    const indexInitial = (pagina - 1) * tamañoGaleria;
    const indexFinal = Math.min(indexInitial + tamañoGaleria, arregloImagenes.length-1);
    const imagenesMostradas = arregloImagenes.slice(indexInitial, indexFinal );
    if (arregloImagenes.length === 0) {
        return null;
    }
    return (
        <>
            <div className="Galeria">
                {imagenesMostradas.map((imagen, index) => (
                    <img key={index} src={imagen.thumbnail} alt={`${imagen.title}`} onClick={() => setIndexImagen(indexInitial + index)} />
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