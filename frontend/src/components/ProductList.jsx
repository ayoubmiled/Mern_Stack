import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { showToast } from '../redux/uiSlice';

// [S6] Catalog emitting Redux actions via useDispatch
// + [S6 Challenge 3] each click also triggers a green toast for 3 seconds
const PRODUCTS = [
  { id: 1, name: 'UltraWide 4K 34" Monitor', price: 850, category: 'Display' },
  { id: 2, name: 'Mechanical RGB Keyboard', price: 180, category: 'Peripheral' },
  { id: 3, name: 'Wireless Ergonomic Mouse', price: 95, category: 'Accessory' },
  { id: 4, name: 'ANC Hi-Fi Headset', price: 320, category: 'Audio' }
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <div className="product-grid">
      {PRODUCTS.map((product) => (
        <div key={product.id} className="product-card">
          <h4>{product.name}</h4>
          <span>{product.price} TND</span>
          {/* Arrow function here! onClick={dispatch(...)} would fire during render */}
          <button
            onClick={() => {
              dispatch(addItem(product)); // cart/addItem action -> slice
              dispatch(showToast(`${product.name} added to cart`)); // ui/showToast
            }}
          >
            + Add
          </button>
        </div>
      ))}
    </div>
  );
}
