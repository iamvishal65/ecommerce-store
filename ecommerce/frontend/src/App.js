import './App.css';
import {BrowserRouter,Route, Routes} from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar';
import Shop from './Pages/Shop';
import ShopCategories from './Pages/ShopCategories';

import Products from './Pages/Products';
import Cart from './Pages/Cart';
import LoginSingup from './Pages/LoginSingup'
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/men_banner.jpg'
import women_banner from  './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.jpg'


function App() {
  return (
    <div >
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}/>

        <Route path='/mens' element={<ShopCategories banner={men_banner} category="men"/>}/>
        <Route path='/women' element={<ShopCategories banner={women_banner} category="women"/>}/>
        <Route path='/kids' element={<ShopCategories banner={kid_banner} category="kids"/>}/>

        <Route path="/products" element={<Products/>}>
        <Route path=':productId' element={<Products/>}/>
        </Route>

        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<LoginSingup/>}/>

      </Routes>
      <Footer/>
      </BrowserRouter>

    </div>
  );
}

export default App;
