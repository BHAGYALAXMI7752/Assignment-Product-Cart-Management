import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { state, dispatch } = useCart();
  const { cartItems } = state;

  const total = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const confirmed = window.confirm(
      `Your total is $${total}. Proceed to checkout?`
    );
    if (confirmed) {
      dispatch({ type: 'CLEAR_CART' });
      alert('Thank you for your purchase!');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="card">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Your Cart</h4>
        </div>
        <div className="card-body">
          <p className="text-muted">Cart is empty</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">Your Cart</h4>
      </div>
      <div className="card-body">
        <div className="list-group list-group-flush mb-3">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <h6 className="mb-1">{item.name}</h6>
                <small className="text-muted">
                  ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                </small>
              </div>
              <div>
                <button
                  className="btn btn-sm btn-outline-secondary me-1"
                  onClick={() =>
                    dispatch({ type: 'INCREMENT_QUANTITY', payload: item.id })
                  }
                >
                  +
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary me-1"
                  onClick={() =>
                    dispatch({ type: 'DECREMENT_QUANTITY', payload: item.id })
                  }
                >
                  -
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() =>
                    dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <h5 className="d-flex justify-content-between">
          <span>Total:</span>
          <span className="text-primary">${total}</span>
        </h5>
        <div className="d-grid gap-2 mt-3">
          <button
            className="btn btn-success"
            onClick={handleCheckout}
          >
            Checkout
          </button>
          <button
            className="btn btn-danger"
            onClick={() => dispatch({ type: 'CLEAR_CART' })}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;