import ItemCard from "./ItemCard";

const CardGrid = ({ listado }) => {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '20px',
    padding: '20px'
  };

  return (
    <div style={gridStyle}>
      {listado.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};
export default CardGrid;
