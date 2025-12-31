import './App.css';
import Site from './layout/Site';
import LoginPage from './modules/auth/pages/LoginPage';
import ProductList from './modules/product/components/ProductList';
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
  return (
      <BrowserRouter>
          <Routes>
            <Route path="/" element={<Site><ProductList/></Site>}/>
            <Route path="/login" element={<LoginPage/>}/>
          </Routes>
        </BrowserRouter>
    )
}

export default App;
