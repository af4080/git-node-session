import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './Components/Shared/Layout';
import ProductList from './Components/Product/ProductList';
import AddProduct from './Components/Product/AddProduct';
import Register from './Components/Users/Register';
import Home from './Components/Shared/Home';
import Login from './Components/Users/Login';
import SingleProduct from './Components/Product/SingleProduct';
import Admin from './Components/Shared/Admin';
// import { PrimeReactProvider, PrimeReactContext } from 'primereact/api';

function App() {
  return (
    <div className="App">
        <Router>
          <Routes>
            <Route path='/' element={<Layout />}>
              <Route index element={<Home/>}></Route>
              <Route path='/products/:categoryProduct' element={<ProductList />}></Route>
              <Route path='/product/:id' element={<SingleProduct/>}></Route>
              <Route path='/products/add' element={<AddProduct />}></Route>
              <Route path='/register' element={<Register/>}></Route>
              <Route path='/login' element={<Login/>}></Route>
              <Route path='/home' element={<Home/>}></Route>
              <Route path='/admin' element={<Admin/>}></Route>
            </Route>
          </Routes>
        </Router>

    </div>
  );
}

export default App;
