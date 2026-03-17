import React from 'react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { dispatch } = useCart();

  return (
    <div className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <h6 className="mb-1">{item.name}</h6>
        <small className="text-muted">
          ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
        </small>
      </div>
      <div>
        <button
          className="btn btn-sm btn-outline-secondary me-1"
          onClick={() => dispatch({ type: 'INCREMENT_QUANTITY', payload: item.id })}
        >
          +
        </button>
        <button
          className="btn btn-sm btn-outline-secondary me-1"
          onClick={() => dispatch({ type: 'DECREMENT_QUANTITY', payload: item.id })}
        >
          –
        </button>
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={() => dispatch({ type: 'REMOVE_FROM_CART', payload: item.id })}
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;