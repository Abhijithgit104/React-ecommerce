// import logo from './logo.svg';
import { Nav } from 'react-bootstrap';
import './App.css';
import Home from './components/home/Home';
import { Route, Routes } from 'react-router-dom';
import ProductList from './components/products/ProductList';
import ProductDetail from './components/products/ProductDetail';
import Contact from './components/contact/Contact';
import { CartProvider } from './context/CartContext';
import CartPage from './components/cart/CartPage';
import About from './components/about/About';


function App() {
  return (
    <CartProvider>
    <div className="App">
      {/* <Home/> */}
    <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<ProductList />} />
  <Route path="/products/:productId" element={<ProductDetail />} />
  <Route path="/contact" element={<Contact/>} />
    <Route path="/cart" element={<CartPage />} />
      <Route path="/about" element={<About />} />
  {/* <Route path="/about" element={<div><h1>About Us</h1></div>} />
  <Route path="/cart" element={<div><h1>Your Cart</h1></div>} />
  <Route path="/login" element={<div><h1>Login Page</h1></div>} /> */}
</Routes>

    </div>
    </CartProvider>
  );
}

export default App;
