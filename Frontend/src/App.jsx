import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Mainlayout from './pages/Mainlayout'
import Home from './pages/Home'
import Navbar from "./components/Navbar"
import './App.css'
import Banner from "./components/Banner"
import Features from "./components/Features"
import Card from "./components/Card"
import About from './pages/About';
import Contact from './pages/Contact';
import Shop from './pages/Shop';
import Cart from './pages/Cart'
import Notfound from './pages/Notfound';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AddProduct from './pages/AddProduct';

function App(){
    return(
        <>
            <BrowserRouter>
            <Routes>
                <Route path ="/" element={<Mainlayout />}>
                    <Route index element={<Home />}/>
                    <Route path='about' element={<About/>}/>
                    <Route path='contact' element={<Contact/>}/>
                    <Route path='shop' element={<Shop/>}/>
                    <Route path='products/:id' element={<ProductDetails />}/>
                    <Route path='cart' element={<Cart/>}/>
                    <Route path='login' element={<Login />} />
                    <Route path='signup' element={<Signup />} />
                    <Route path ='addproduct' element = {<AddProduct />} />
                    <Route path='*' element={<Notfound/>}/>

                </Route>
            </Routes>
            </BrowserRouter>

            
        </>
    )
}

export default App