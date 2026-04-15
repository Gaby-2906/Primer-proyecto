const ItemCard = ({ item }) => {
  const cardStyle = {
    border: item.destacado ? '2px solid gold' : '1px solid #ccc',
    padding: '15px',
    margin: '10px',
    borderRadius: '8px',
    backgroundColor: item.destacado ? '#fffdf0' : 'white',
    color: 'black',
    textAlign: 'center'
  };

  return (
    <div style={cardStyle}>
      <h3>{item.titulo}</h3>
      <p><strong>Categoría:</strong> {item.categoria}</p>
      <p><strong>Año:</strong> {item.anio}</p>
      {item.destacado && <p style={{color: 'orange', fontWeight: 'bold'}}>⭐ DESTACADO</p>}
    </div>
  );
};
export default ItemCard;