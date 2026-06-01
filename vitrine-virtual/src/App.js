import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Header from './components/Header';
import { Routes, Route } from 'react-router-dom'; 
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail'; 
import ProductNew from './components/ProductNew';

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<ProductList />} /> 
          <Route path="/produto/:id" element={<ProductDetail />} />
          <Route path="/cadastro" element={<ProductNew />} />
        </Routes>
      </main>
      
      <footer className="text-center mt-4">
        <hr className="my-4" />
        <p className='footer'>Vinyl Empire &copy; 2026</p>
      </footer>
    </>
  );
}

export default App;