import Input from "./ui/Input.jsx"
import Boton from "./ui/Boton.jsx"
function Header({arregloProductos,setArregloProductos, palabra, setPalabra}) {

    const Buscar = () => {
        if (!palabra) return;
        fetch(`http://localhost:3000/amazon?q=${palabra}`)
        .then(res => res.json())
        .then(data => setArregloProductos(data));
    }    
    const ModificarPalabra = (e) => {
        setPalabra(e.target.value)
    }  
    const propsInput = {
        placeholder: "Buscar productos",
        onChange: ModificarPalabra,
        type: "text"
    }
    const propsBoton = {
        onClick: Buscar,
        texto: "Buscar"

    }
    return (
        < div className="Header">
            <h1>Parcial Serpai - consumo de Amazon</h1>
            <Input {...propsInput} />
            <Boton {...propsBoton} />
        </div>
    )
}
export default Header;