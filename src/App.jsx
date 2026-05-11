import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Products from "./pages/Products"
import Contacto from "./pages/Contacto"


function App() {

  return (
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/contacto" element={<Contacto/>}/>
      </Routes>
    
)
}

export default App
