import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  decreaseQuantity, formatPrice, increaseQuantity, removeItem, selectCartItems, selectCartTotal,
} from './CartSlice.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');
  const items = Object.values(useSelector(selectCartItems));
  const total = useSelector(selectCartTotal);
  const isEmpty = items.length === 0;

  return (
    <main className="page-shell cart-page">
      <h1>Shopping Cart</h1>
      {isEmpty ? <p className="empty-cart">Your cart is empty.</p> : (
        <ul className="cart-list">
          {items.map((item) => (
            <li className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product">
                <h2>{item.name}</h2>
                <p>{formatPrice(item.price)} each</p>
                <div className="quantity" role="group" aria-label={`Quantity for ${item.name}`}>
                  <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
                  <output aria-live="polite">{item.quantity}</output>
                  <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                </div>
              </div>
              <div className="cart-row-end">
                <span className="price" aria-label={`Line total ${formatPrice(item.price * item.quantity)}`}>
                  {formatPrice(item.price * item.quantity)}
                </span>
                <button className="delete-button" type="button" aria-label={`Delete ${item.name}`} onClick={() => dispatch(removeItem(item.id))}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <section className="cart-summary" aria-label="Order summary">
        <p className="cart-total" aria-live="polite"><strong>Total</strong> <strong>{formatPrice(total)}</strong></p>
        <div className="cart-actions">
          <Link className="button button-secondary" to="/plants">Continue Shopping</Link>
          <button className="button" type="button" disabled={isEmpty} onClick={() => setCheckoutMessage('Checkout is coming soon.')}>Checkout</button>
        </div>
        <p className="checkout-message" role="status">{!isEmpty && checkoutMessage}</p>
      </section>
    </main>
  );
}
