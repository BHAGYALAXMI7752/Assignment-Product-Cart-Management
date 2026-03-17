import React from 'react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { state } = useCart();
  const itemCount = state.cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <span className="me-2">🛍️</span>
          Product Cart
        </a>

        <div className="d-flex">
          <button className="btn btn-outline-primary position-relative">
            <span className="me-1">🛒</span>
            Cart
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {itemCount}
              <span className="visually-hidden">items in cart</span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;