function Boton({ onClick, texto, disabled }) {
  return (
    <button className="btn-search" onClick={onClick} disabled={disabled}>
      {texto}
    </button>
  );
}

export default Boton;