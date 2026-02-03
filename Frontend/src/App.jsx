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
                    <Route path='cart' element={<Cart/>}/>
                    <Route path='*' element={<Notfound/>}/>

                </Route>
            </Routes>
            </BrowserRouter>

            
        </>
    )
}

export default App