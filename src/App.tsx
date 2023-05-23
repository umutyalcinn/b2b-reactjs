import './App.css';
import Site from './layout/Site';
import LoginPage from './modules/auth/pages/LoginPage';
import ProductList from './modules/product/components/ProductList';

function App() {
  return (
    <Site>
        <ProductList/>
    </Site>
  );
}

export default App;
