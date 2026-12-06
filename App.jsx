import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import AdminProducts from './pages/AdminProducts'
import NavBar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Register from './pages/Register'
import ProductDetail from './pages/ProductDetail'
import AdminUsers from './pages/AdminUsers'
import Login from './pages/Login'
import './src/App.css'
import Cart from "./pages/Cart";
import AdminRoute from './pages/AdminRute'

function App() {

  return (
    <>
      <NavBar />
      <main className='main-container'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products/:id' element={<ProductDetail />} />
          <Route path='/products' element={<Products />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/register' element={<Register />} />
          <Route path='/admin-products' element={<AdminRoute><AdminProducts /></AdminRoute>} />
          <Route path='/admin-users' element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path='/login' element={<Login />} />
        </Routes>
      </main>


      <Footer />

    </>
  )
}

export default App