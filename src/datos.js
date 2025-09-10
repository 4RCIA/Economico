import logo from './logo.svg';
import './App.css';
import TargetaDatos from './componentes/TargetaDatos';
import ProductTable from './componentes/ProductTable';
import Tabla from './componentes/Tabla';
import Filtro from './componentes/Filtro';
import { useState } from "react";

function Datos() {
  const [activa, setActiva] = useState(null);
  return (
  <div>

    <div className="App">
      <TargetaDatos 
      titulo="Ingresos"
      numero="1'623'000"
      id="1"
      activa={activa}
      setActiva={setActiva}/>
      <TargetaDatos 
      titulo="Gastos"
      numero="500.000"
      id="2"
      activa={activa}
      setActiva={setActiva}/>
      <TargetaDatos 
      titulo="Deudas"
      numero="200.000"
      id="3"
      activa={activa}
      setActiva={setActiva}/>
      <TargetaDatos 
      titulo="Ahorros"
      numero="600.000"
      id="4"
      activa={activa}
      setActiva={setActiva}/>
    </div>
    
    <div className='info'>
      
      <Tabla 
      activa={activa}/>
      
    </div>
  </div>
    
  );
}

export default Datos;