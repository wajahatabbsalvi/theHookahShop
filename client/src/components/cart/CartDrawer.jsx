import { Link } from "react-router-dom";
import { HiOutlineX } from "react-icons/hi";
import { useCart } from "../../context/CartContext";
import "./CartDrawer.css";

function CartDrawer() {
  const { items, removeFromCart, updateQty, total, clearCart, drawerOpen, closeCart } = useCart();
  if (!drawerOpen) return null;

  return (
    <>
      <button type="button" className="cart-backdrop" aria-label="Close cart drawer" onClick={closeCart} />
      <aside className="cart-drawer open" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="cart-drawer-header">
          <h3>Your Cart ({items.reduce((sum, it) => sum + (it.qty || 1), 0)})</h3>
          <button type="button" className="cart-close-btn" aria-label="Close cart" onClick={closeCart}><HiOutlineX /></button>
        </div>
        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
              <Link to="/products" className="primary-action-link" onClick={closeCart}>Shop Now</Link>
            </div>
          ) : (
            items.map((it) => (
              <div className="cart-item" key={it.id}>
                <div className="ci-left">
                  <div className="ci-name">{it.name}</div>
                  <div className="ci-price">Rs {it.price.toLocaleString()}</div>
                </div>
                <div className="ci-right">
                  <input type="number" min={1} aria-label={`Quantity for ${it.name}`} value={it.qty} onChange={(e) => updateQty(it.id, Math.max(1, Number(e.target.value) || 1))} />
                  <button type="button" className="ci-remove" onClick={() => removeFromCart(it.id)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-total-row"><span>Subtotal</span><strong>Rs {total.toLocaleString()}</strong></div>
            <div className="cart-drawer-actions">
              <button type="button" onClick={clearCart} className="secondary-action-link">Clear</button>
              <Link to="/checkout" state={{ product: items.length === 1 ? items[0] : null }} className="primary-action-link" onClick={closeCart}>Checkout</Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
export default CartDrawer;
