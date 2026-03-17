import React, { useState } from 'react';
import { addProduct } from '../services/productService';

const ProductForm = ({ onProductAdded }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const newProduct = await addProduct({ name, price: parseFloat(price) });
      onProductAdded(newProduct);
      setName('');
      setPrice('');
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <h3>Add Product</h3>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="form-control"
          required
        />
      </div>
      <div className="mb-2">
        <input
          type="number"
          step="0.01"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          className="form-control"
          required
        />
      </div>
      <button type="submit" className="btn btn-success" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Product'}
      </button>
    </form>
  );
};

export default ProductForm;