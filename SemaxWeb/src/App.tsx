import { Routes, Route } from 'react-router-dom'
import HomePage from './view/page/HomePage'
import ProductsPage from './view/page/ProductsPage'
import ProductDetailPage from './view/page/ProductDetailPage'
import Header from './view/components/header/Header'
import Footer from './view/components/footer/Footer'
import ScrollBar from './view/components/scrollbar/ScrollBar'


function App() {
  return (
    <>
      <Header/>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/home' element={<HomePage />} />
          <Route path='/products' element={<ProductsPage />} />
          <Route path='/products/:slug' element={<ProductDetailPage />} />
        </Routes>
      <Footer/>
      <ScrollBar/>
    </>
  )
}

export default App
