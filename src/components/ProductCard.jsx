import { useState } from 'react';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';

// ─── Figma spec: desktop-product-cards-21 ────────────────────────────────────
// Card:        width 183px · height 400px · bg #FFFFFF
// Image area:  width 183px · height 238px (fixed, no overflow)
// Info frame:  padding 25px 25px 35px · gap 10px · height 162px
// Name (h5):   Montserrat 700 16px · color #252B42 · ls 0.1px · centered
// Dept (link): Montserrat 700 14px · color #737373 · ls 0.2px · centered
// Prices row:  padding 5px 3px · gap 5px
//   old price: Montserrat 700 16px · color #BDBDBD · strikethrough
//   new price: Montserrat 700 16px · color #23856D
// NO stars shown on the card (only on detail page)

export default function ProductCard({ product }) {
  const dispatch  = useDispatch();
  const history   = useHistory();
  const wishlist  = useSelector(s => s.wishlist.items);
  const isWished  = wishlist.some(i => i.id === product.id);
  const [hover, setHover]       = useState(false);
  const [imgScale, setImgScale] = useState('scale(1)');

  const addToCart = e => {
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast.success(`${product.name} added to cart!`, { autoClose: 2000 });
  };

  const toggleWish = e => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    toast.info(isWished ? 'Removed from wishlist' : 'Added to wishlist!', { autoClose: 2000 });
  };

  const goDetail = () => history.push(`/product/${product.id}`);

  return (
    <div
      onClick={goDetail}
      style={{
        width: 183,
        height: 400,
        background: '#FFFFFF',
        cursor: 'pointer',
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        boxShadow: hover ? '0 8px 24px rgba(0,0,0,0.12)' : 'none',
        transition: 'box-shadow 0.25s',
      }}
      onMouseEnter={() => { setHover(true);  setImgScale('scale(1.05)'); }}
      onMouseLeave={() => { setHover(false); setImgScale('scale(1)');    }}
    >
      {/* ── Image — 183 × 238px fixed ── */}
      <div style={{
        width: 183,
        height: 238,
        flexShrink: 0,
        overflow: 'hidden',
        position: 'relative',
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transform: imgScale,
            transition: 'transform 0.5s ease',
          }}
        />

        {/* Hover overlay: 3 action buttons */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: hover ? 1 : 0,
          transition: 'opacity 0.25s',
        }}>
          <Btn onClick={addToCart}  title="Add to Cart"><ShoppingCart size={15} /></Btn>
          <Btn onClick={toggleWish} title="Wishlist" red={isWished}>
            <Heart size={15} fill={isWished ? '#fff' : 'none'} />
          </Btn>
          <Btn onClick={e => { e.stopPropagation(); goDetail(); }} title="Quick View">
            <Eye size={15} />
          </Btn>
        </div>
      </div>

      {/* ── Info frame — padding 25px 25px 35px · gap 10px · height 162px ── */}
      <div style={{
        width: 183,
        height: 162,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '25px 25px 35px',
        gap: 10,
        boxSizing: 'border-box',
      }}>
        {/* Name — h5 Montserrat 700 16px #252B42 ls 0.1px */}
        <h5 style={{
          margin: 0,
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 16,
          lineHeight: '24px',
          letterSpacing: '0.1px',
          color: '#252B42',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          width: '100%',
        }}>
          {product.name}
        </h5>

        {/* Department — link Montserrat 700 14px #737373 ls 0.2px */}
        <span style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700,
          fontSize: 14,
          lineHeight: '24px',
          letterSpacing: '0.2px',
          color: '#737373',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          width: '100%',
        }}>
          {product.department}
        </span>

        {/* Prices — padding 5px 3px · gap 5px */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          padding: '5px 3px',
          gap: 5,
        }}>
          {/* Old price — #BDBDBD strikethrough */}
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            lineHeight: '24px',
            letterSpacing: '0.1px',
            color: '#BDBDBD',
            textDecoration: 'line-through',
          }}>
            ${product.oldPrice.toFixed(2)}
          </span>

          {/* New price — #23856D */}
          <span style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            lineHeight: '24px',
            letterSpacing: '0.1px',
            color: '#23856D',
          }}>
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Small reusable action button ────────────────────────────────────────────
function Btn({ children, onClick, title, red = false }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      title={title}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        width: 34,
        height: 34,
        borderRadius: '50%',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        background: red ? '#E2462C' : h ? '#23A6F0' : '#FFFFFF',
        color:      red || h ? '#FFFFFF' : '#252B42',
        transition: 'background 0.2s, color 0.2s',
      }}
    >
      {children}
    </button>
  );
}
