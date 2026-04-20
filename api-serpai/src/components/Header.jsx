import Input from "./ui/Input.jsx"
import Boton from "./ui/Boton.jsx"

function Header({
  palabra, 
  setPalabra, 
  onBuscar,  // Nueva prop desde App
  loading    // Nueva prop
}) {
  const ModificarPalabra = (e) => {
    setPalabra(e.target.value)
  }  

  const propsInput = {
    placeholder: "Buscar productos",
    onChange: ModificarPalabra,
    type: "text",
    disabled: loading  
  }
  
  const propsBoton = {
    onClick: onBuscar,  
    texto: loading ? "Buscando..." : "Buscar",  
    disabled: loading || !palabra.trim()  // 
  }

  return (
    <div className="Header">
      <h1>Parcial Serpai - consumo de Amazon</h1>
      <Input {...propsInput} />
      <Boton {...propsBoton} />
    </div>
  )
}

export default Header;