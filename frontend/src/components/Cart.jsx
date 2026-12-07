import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';

// [S6] Cart connected to the Redux store with surgical useSelector reads
// + [S6 Challenge 2] promo code engine (POLY2027 = -20%)
export default function Cart() {
  const { items, totalCount, totalPrice, discountPercent } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();
  const [promo, setPromo] = useState('');

  // Discounted amount shown in green when a valid code is applied
  const finalPrice = totalPrice * (1 - discountPercent / 100);

  return (
    <div className="cart-card">
      <div className="cart-header">
        <h3>My Redux Cart</h3>
        {items.length > 0 && (
          <button onClick={() => dispatch(clearCart())}>Clear</button>
        )}
      </div>

      {items.length === 0 ? (
        <p>The cart is currently empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-row">
              <span>
                {item.name} ({item.price} TND x {item.quantity})
              </span>
              <div>
                <button onClick={() => dispatch(removeItem(item.id))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(addItem(item))}>+</button>
              </div>
            </div>
          ))}

          <p>
            Total items: <strong>{totalCount}</strong>
          </p>
          <p>
            Subtotal: <strong>{totalPrice} TND</strong>
          </p>

          {/* [S6 Challenge 2] promo code input */}
          <div className="promo-row">
            <input
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Promo code (POLY2027)"
            />
            <button onClick={() => dispatch(applyPromoCode(promo))}>
              Apply
            </button>
          </div>
          {discountPercent > 0 && (
            <p className="promo-price">
              Final price (-{discountPercent}%): <strong>{finalPrice} TND</strong>
            </p>
          )}
        </>
      )}
    </div>
  );
}
