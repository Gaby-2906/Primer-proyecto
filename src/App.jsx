import { useState } from 'react';
import { catalogo } from './data';
import CustomHeader from './components/CustomHeader';
import CardGrid from './components/CardGrid';

function App() {
  const [busqueda, setBusqueda] = useState("");

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
  };

  const itemsFiltrados = catalogo.filter((item) =>
    item.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
    item.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <CustomHeader />
      <main>
        <div style={{ textAlign: 'center', margin: '20px' }}>
          <input 
            type="text" 
            placeholder="Buscar por nombre o categoría..." 
            value={busqueda}
            onChange={handleBusqueda}
            style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
          />
        </div>
        <CardGrid listado={itemsFiltrados} />
      </main>
      <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #ccc' }}>
        <p>© 2026 Gabriela Vazquez Pilon</p>
      </footer>
    </div>
  );
}

export default App;
