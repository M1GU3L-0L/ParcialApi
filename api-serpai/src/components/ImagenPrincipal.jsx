function ImagenPrincipal({ producto, }) {
  if (!producto) {
    return (
      <div className="detalle">
        <p>Busca un producto...</p>
      </div>
    );
  }

  return (
    <div className="detalle">
      
      {/* 🔥 CLICK → AMAZON */}
      <a 
        href={producto.link} 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <img src={producto.thumbnail} alt={producto.title} />
      </a>

      {/* INFO */}
      <p className="categoria">Producto</p>

      <h2>{producto.title}</h2>

      <p className="price">
        {producto.price || "Sin precio"}
      </p>

      <p className="rating">
        ⭐ {producto.rating || "N/A"}
      </p>
    </div>
  );
}

export default ImagenPrincipal;