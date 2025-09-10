import Inicio_sesion from "./iniciasesion";
import Datos from "./datos"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {



  return (

    <Router>
      <Routes>
        <Route path="/datos" element={<Datos />} />     {/* Vista principal */}
        <Route path="/inicio" element={<Inicio_sesion />} />     {/* Vista principal */}
      </Routes>
    </Router> 
  );
}

export default App;
