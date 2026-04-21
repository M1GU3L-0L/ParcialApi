import Input from "./ui/Input.jsx";
import Boton from "./ui/Boton.jsx";

function Header({ palabra, setPalabra, onBuscar, loading }) {

  const ModificarPalabra = (e) => {
    setPalabra(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading && palabra.trim()) {
      onBuscar();
    }
  };

  const propsInput = {
    placeholder: "Buscar productos...",
    onChange: ModificarPalabra,
    onKeyDown: handleKeyDown,
    type: "text",
    value: palabra,
    disabled: loading
  };

  const propsBoton = {
    onClick: onBuscar,
    texto: loading ? "Buscando..." : "Buscar",
    disabled: loading || !palabra.trim()
  };

  return (
    <div className="header">
      <h1 className="logo">SerpAmazon</h1>

      <div className="search-container">
        <Input {...propsInput} />
        <Boton {...propsBoton} />
      </div>
    </div>
  );
}

export default Header;