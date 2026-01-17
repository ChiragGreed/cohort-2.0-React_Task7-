import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home';
import Products from './Pages/Products';
import Product_Detail from './Pages/Product_Detail';


const App = () => {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id/Detail" element={<Product_Detail />} />
      </Routes>
    </div>
  )
}

export default App
