import Boton from "./ui/Boton.jsx";
function ImagenPrincipal({arregloImagenes, indexImagen, setIndexImagen}) {
    const Anterior = () => {
        if (indexImagen > 0) {  
            setIndexImagen(indexImagen - 1);
        } else {
            setIndexImagen(arregloImagenes.length - 1);
        }
    };
    const Siguiente = () => {
        if (indexImagen < arregloImagenes.length - 1) {
            setIndexImagen(indexImagen + 1);
        } else {
            setIndexImagen(0);
        }
    };
    if (arregloImagenes.length === 0) {
            return <p>No se han encontrado imagenes</p>;
    }
    return (  
        <>
            <a className="ImagenPrincipal"  target="_blank" rel="noopener noreferrer">
                <img src={arregloImagenes[indexImagen].original} alt="Imagen Principal" />
            </a>
            <div className="infoImagen">
                <span>{arregloImagenes[indexImagen].source}</span>
                <span>{arregloImagenes[indexImagen].original_height}x {arregloImagenes[indexImagen].original_width}</span> 
                <h3>{arregloImagenes[indexImagen].title}</h3>
            </div>
            <Boton onClick={Anterior} texto="Anterior" />
            <Boton onClick={Siguiente} text="Siguiente" />
        </>
    );
}
export default ImagenPrincipal;