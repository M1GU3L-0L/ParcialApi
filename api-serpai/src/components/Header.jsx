import Input from "./ui/Input.jsx"
import Boton from "./ui/Boton.jsx"
function Header({arregloImagenes,setArregloImagenes, palabra, setPalabra}) {

    const Buscar = () => {
        if (!palabra) return;
        fetch(`http://localhost:3000/imagenes?q=${palabra}`)
        .then(res => res.json())
        .then(data => setArregloImagenes(data));
    }    
    const ModificarPalabra = (e) => {
        setPalabra(e.target.value)
    }   
    const propsInput = {
        placeholder: "Buscar imagenes",
        onChange: ModificarPalabra,
        type: "text"
    }
    const propsBoton = {
        onClick: Buscar,
        texto: "Buscar"

    }
    return (
        < div className="Header">
            <h1>Serpai - consumo de Google Imagenes</h1>
            <Input {...propsInput} />
            <Boton {...propsBoton} />
        </div>
    )
}
export default Header;