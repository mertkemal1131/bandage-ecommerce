import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Trash2, Plus, Minus, ShoppingBag, ChevronRight, ArrowLeft } from 'lucide-react';

const F = { fontFamily: 'Montserrat, sans-serif' };

export default function CartPage() {
  const dispatch = useDispatch();
  const { items, total } = useSelector(s => s.cart);
  const shipping = total > 50 ? 0 : 4.99;
  const tax = total * 0.08;
  const grand = total + shipping + tax;

  const update = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const remove = (id, name) => { dispatch({ type: 'REMOVE_FROM_CART', payload: id }); toast.info(`${name} removed`); };

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', ...F }}>
      {/* Breadcrumb */}
      <div style={{ background: '#FAFAFA', padding: '40px 0', textAlign: 'center', borderBottom: '1px solid #E8E8E8' }}>
        <h1 style={{ fontWeight: 700, fontSize: 24, color: '#252B42', marginBottom: 8 }}>Shopping Cart</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#252B42', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#BDBDBD' }}>›</span>
          <span>Cart</span>
        </div>
      </div>

      <div style={{ maxWidth: 1050, margin: '0 auto', padding: '40px 24px' }}>
        {items.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '100px 0', gap: 16 }}>
            <ShoppingBag size={72} color="#E8E8E8" />
            <h2 style={{ fontWeight: 700, fontSize: 22, color: '#252B42' }}>Your cart is empty</h2>
            <p style={{ fontSize: 14, color: '#737373' }}>Looks like you haven't added anything yet.</p>
            <Link to="/shop" style={{ background: '#23A6F0', color: '#fff', textDecoration: 'none', padding: '14px 40px', borderRadius: 5, fontWeight: 700, fontSize: 14, marginTop: 8 }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Items table */}
            <div style={{ flex: 1, minWidth: 320 }}>
              <div style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 5, overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1.5fr 1fr 40px', gap: 0, padding: '14px 20px', background: '#FAFAFA', borderBottom: '1px solid #E8E8E8' }}>
                  {['Product', 'Price', 'Quantity', 'Total', ''].map(h => (
                    <span key={h} style={{ fontWeight: 700, fontSize: 12, color: '#737373', letterSpacing: '0.2px', textTransform: 'uppercase' }}>{h}</span>
                  ))}
                </div>
                {/* Rows */}
                {items.map(item => (
                  <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1.5fr 1fr 40px', gap: 0, padding: '16px 20px', borderBottom: '1px solid #E8E8E8', alignItems: 'center' }}>
                    {/* Product */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Link to={`/product/${item.id}`}>
                        <img src={item.image} alt={item.name} style={{ width: 60, height: 72, objectFit: 'cover', borderRadius: 4 }} />
                      </Link>
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 14, color: '#252B42', marginBottom: 3 }}>{item.name}</p>
                        <p style={{ fontWeight: 600, fontSize: 12, color: '#737373' }}>{item.department}</p>
                      </div>
                    </div>
                    {/* Price */}
                    <span style={{ fontWeight: 700, fontSize: 14, color: '#252B42' }}>${item.price.toFixed(2)}</span>
                    {/* Qty */}
                    <div style={{ display: 'flex', border: '1px solid #E8E8E8', borderRadius: 4, overflow: 'hidden', width: 100 }}>
                      <button onClick={() => update(item.id, item.qty - 1)} style={{ width: 32, height: 36, border: 'none', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Minus size={12} color="#737373" />
                      </button>
                      <span style={{ width: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, borderLeft: '1px solid #E8E8E8', borderRight: '1px solid #E8E8E8' }}>{item.qty}</span>
                      <button onClick={() => update(item.id, item.qty + 1)} style={{ width: 32, height: 36, border: 'none', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={12} color="#737373" />
                      </button>
                    </div>
                    {/* Total */}
                    <span style={{ fontWeight: 700, fontSize: 14, color: '#23856D' }}>${(item.price * item.qty).toFixed(2)}</span>
                    {/* Remove */}
                    <button onClick={() => remove(item.id, item.name)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Trash2 size={16} color="#BDBDBD" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
                <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#23A6F0', textDecoration: 'none', fontWeight: 700, fontSize: 14 }}>
                  <ArrowLeft size={14} /> Continue Shopping
                </Link>
                <button onClick={() => { dispatch({ type: 'CLEAR_CART' }); toast.info('Cart cleared'); }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#737373', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Trash2 size={13} /> Clear Cart
                </button>
              </div>

              {/* Coupon */}
              <div style={{ background: '#fff', border: '1px solid #E8E8E8', borderRadius: 5, padding: 20, marginTop: 16 }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, color: '#252B42', marginBottom: 12 }}>Coupon Code</h3>
                <div style={{ display: 'flex', gap: 0, border: '1px solid #E8E8E8', borderRadius: 5, overflow: 'hidden' }}>
                  <input type="text" placeholder="Enter coupon code" style={{ flex: 1, border: 'none', padding: '12px 14px', fontFamily: 'Montserrat', fontSize: 14, outline: 'none', color: '#252B42' }} />
                  <button style={{ background: '#23A6F0', color: '#fff', border: 'none', padding: '12px 20px', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div style={{ width: 300, flexShrink: 0, background: '#fff', border: '1px solid #E8E8E8', borderRadius: 5, padding: 24, position: 'sticky', top: 90 }}>
              <h2 style={{ fontWeight: 700, fontSize: 18, color: '#252B42', marginBottom: 20 }}>Order Summary</h2>
              {[
                ['Subtotal', `$${total.toFixed(2)}`],
                ['Shipping', shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`],
                ['Tax (8%)', `$${tax.toFixed(2)}`],
              ].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 14 }}>
                  <span style={{ fontWeight: 600, color: '#737373' }}>{k}</span>
                  <span style={{ fontWeight: 700, color: v === 'FREE' ? '#23856D' : '#252B42' }}>{v}</span>
                </div>
              ))}
              {shipping > 0 && (
                <p style={{ fontSize: 12, color: '#23A6F0', fontWeight: 600, background: '#f0f9ff', padding: '8px 12px', borderRadius: 4, marginBottom: 14 }}>
                  Add ${(50 - total).toFixed(2)} more for free shipping!
                </p>
              )}
              <div style={{ borderTop: '1px solid #E8E8E8', paddingTop: 14, display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontWeight: 700, fontSize: 16, color: '#252B42' }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: 20, color: '#252B42' }}>${grand.toFixed(2)}</span>
              </div>
              <Link to="/checkout" style={{
                display: 'block', textAlign: 'center', background: '#23A6F0', color: '#fff',
                textDecoration: 'none', padding: '14px', borderRadius: 5,
                fontWeight: 700, fontSize: 14, marginBottom: 12,
              }}>
                Proceed to Checkout
              </Link>
              <div style={{ textAlign: 'center', fontSize: 12, color: '#737373', fontWeight: 600 }}>
                🔒 Secure checkout
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 10 }}>
                {['VISA', 'MC', 'AMEX', 'PP'].map(p => (
                  <span key={p} style={{ fontSize: 10, fontWeight: 700, border: '1px solid #E8E8E8', borderRadius: 3, padding: '3px 6px', color: '#737373' }}>{p}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
