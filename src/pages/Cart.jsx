import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  incrementQty,
  decrementQty,
  removeFromCart,
} from "../features/cart/cartSlice";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="container empty-state">
        <h2>Your cart is empty</h2>
        <p>Items you add to your cart will show up here.</p>
        <Link to="/products" className="btn">
          Browse products
        </Link>
      </div>
    );
  }

  const shipping = total > 75 ? 0 : 6.5;

  return (
    <div className="container">
      <div className="section-head">
        <h2>
          <span className="index">03</span> Your cart
        </h2>
      </div>

      <div className="cart-layout">
        <div>
          {items.map((item) => (
            <div className="cart-row" key={item.id}>
              <div className="cart-thumb">
                <img src={item.image} alt={item.name} />
              </div>
              <div>
                <h4 className="cart-item-name">{item.name}</h4>
                <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                <button className="remove-link" onClick={() => dispatch(removeFromCart(item.id))}>
                  Remove
                </button>
              </div>
              <div className="qty-stepper">
                <button onClick={() => dispatch(decrementQty(item.id))}>−</button>
                <span>{item.qty}</span>
                <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
              </div>
              <div className="product-price">${(item.price * item.qty).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <aside className="summary-card">
          <h3>Order summary</h3>
          <div className="summary-line">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-line">
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${(total + shipping).toFixed(2)}</span>
          </div>
          <button className="btn btn-block" onClick={() => alert("This is a demo checkout — no payment was taken.")}>
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
}
