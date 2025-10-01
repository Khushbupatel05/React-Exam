import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Login from './Pages/Login'
import Products from './Pages/Products'
import AddProduct from './Components/AddProduct'
import ProductTable from './Components/ProductTable'

const App = () => {
  return (
    <>
      <BrowserRouter>
          <Header />      
          <Routes>
            <Route path='/' element={<Products />}/>
            <Route path='/add-product' element={<AddProduct />}/>
            <Route path='/add-product' element={<ProductTable />}/>
            <Route path='./login' element={<Login />}/>
          </Routes>
      </BrowserRouter>
    </>
  )
}

export default App