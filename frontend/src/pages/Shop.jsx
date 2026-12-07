import React from 'react';
import ProductList from '../components/ProductList';
import Cart from '../components/Cart';

// [S6] TechStore page: catalog (dispatch) + cart (useSelector) side by side
export default function Shop() {
  return (
    <div className="shop-layout">
      <ProductList />
      <Cart />
    </div>
  );
}
