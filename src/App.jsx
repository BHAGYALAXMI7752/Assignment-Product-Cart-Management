import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import Header from './components/Header';
import Cart from './components/Cart'; // import the Cart component

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <CartProvider>
      <Header />
      <div className="container my-4">
        <div className="row">
          {/* Left column: product form and product list */}
          <div className="col-md-8">
            <ProductForm onProductAdded={handleProductAdded} />
            <ProductList key={refreshKey} />
          </div>
          {/* Right column: cart */}
          <div className="col-md-4">
            <Cart />
          </div>
        </div>
      </div>
    </CartProvider>
  );
}

export default App;