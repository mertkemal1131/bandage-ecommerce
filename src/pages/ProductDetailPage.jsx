import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Heart, ShoppingCart, Star, ChevronRight, Minus, Plus, Share2 } from 'lucide-react';
import { products } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const F = { fontFamily: 'Montserrat, sans-serif' };

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const dispatch = useDispatch();
  const wishlist = useSelector(s => s.wishlist.items);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  if (!product) return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, ...F }}>
      <p style={{ fontSize: 20, fontWeight: 700, color: '#737373' }}>Product not found</p>
      <Link to="/shop" style={{ color: '#23A6F0', fontWeight: 700, textDecoration: 'none' }}>← Back to Shop</Link>
    </div>
  );

  const isWishlisted = wishlist.some(i => i.id === product.id);
  const thumbImgs = [product.image, product.image, product.image, product.image];
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_TO_CART', payload: product });
    toast.success(`${qty}× ${product.name} added to cart!`);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#fff', ...F }}>
      {/* Breadcrumb */}
      <div style={{ background: '#FAFAFA', padding: '16px 0', borderBottom: '1px solid #E8E8E8' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#737373', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" style={{ color: '#737373', textDecoration: 'none' }}>Shop</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#252B42' }}>{product.name}</span>
        </div>
      </div>

      <div style={{ maxWidth: 1050, margin: '0 auto', padding: '40px 24px' }}>
        {/* Product section */}
        <div style={{ display: 'flex', gap: 40, marginBottom: 60, flexWrap: 'wrap' }}>

          {/* Images */}
          <div style={{ display: 'flex', gap: 16, flex: '0 0 auto' }}>
            {/* Thumbnails */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {thumbImgs.map((src, i) => (
                <button key={i} onClick={() => setActiveImg(i)} style={{
                  width: 72, height: 80, borderRadius: 4, overflow: 'hidden', padding: 0,
                  border: `2px solid ${activeImg === i ? '#23A6F0' : 'transparent'}`, cursor: 'pointer',
                }}>
                  <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
            {/* Main image */}
            <div style={{ width: 380, height: 480, borderRadius: 8, overflow: 'hidden', background: '#FAFAFA', flexShrink: 0 }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 280, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h1 style={{ fontWeight: 700, fontSize: 24, lineHeight: '32px', color: '#252B42', margin: 0 }}>{product.name}</h1>

            {/* Stars */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14} color={s <= product.rating ? '#FFCE31' : '#BDBDBD'} fill={s <= product.rating ? '#FFCE31' : '#BDBDBD'} />
                ))}
              </div>
              <span style={{ fontWeight: 700, fontSize: 12, color: '#737373' }}>{product.reviews} Reviews</span>
            </div>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 28, color: '#252B42' }}>${product.price.toFixed(2)}</span>
              <span style={{ fontWeight: 700, fontSize: 16, color: '#BDBDBD', textDecoration: 'line-through' }}>${product.oldPrice.toFixed(2)}</span>
              <span style={{ background: 'rgba(45,192,113,0.1)', color: '#2DC071', fontWeight: 700, fontSize: 12, padding: '4px 10px', borderRadius: 4 }}>
                -{discount}% OFF
              </span>
            </div>

            <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '20px', margin: 0 }}>{product.description}</p>

            {/* Colors */}
            <div>
              <p style={{ fontWeight: 700, fontSize: 12, color: '#252B42', letterSpacing: '0.1px', marginBottom: 8, textTransform: 'uppercase' }}>Color</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {product.colors.map((color, i) => (
                  <button key={i} onClick={() => setSelectedColor(i)} style={{
                    width: 28, height: 28, borderRadius: '50%', background: color, cursor: 'pointer',
                    border: `3px solid ${selectedColor === i ? '#252B42' : 'transparent'}`,
                    outline: `2px solid ${selectedColor === i ? '#252B42' : 'transparent'}`,
                    transition: 'all 0.15s',
                  }} />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p style={{ fontWeight: 700, fontSize: 12, color: '#252B42', letterSpacing: '0.1px', marginBottom: 8, textTransform: 'uppercase' }}>Size</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((size, i) => (
                  <button key={i} onClick={() => setSelectedSize(i)} style={{
                    minWidth: 40, padding: '6px 12px', borderRadius: 4, cursor: 'pointer',
                    fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13, transition: 'all 0.15s',
                    border: `2px solid ${selectedSize === i ? '#252B42' : '#E8E8E8'}`,
                    background: selectedSize === i ? '#252B42' : '#fff',
                    color: selectedSize === i ? '#fff' : '#737373',
                  }}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + CTA */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', border: '2px solid #E8E8E8', borderRadius: 5, overflow: 'hidden' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 40, height: 44, border: 'none', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Minus size={14} color="#252B42" />
                </button>
                <span style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: '#252B42', borderLeft: '2px solid #E8E8E8', borderRight: '2px solid #E8E8E8' }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ width: 40, height: 44, border: 'none', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Plus size={14} color="#252B42" />
                </button>
              </div>
              <button onClick={handleAddToCart} style={{
                display: 'flex', alignItems: 'center', gap: 8, background: '#23A6F0', color: '#fff',
                border: 'none', borderRadius: 5, padding: '12px 24px', fontFamily: 'Montserrat',
                fontWeight: 700, fontSize: 14, cursor: 'pointer', flex: 1,
                justifyContent: 'center', minWidth: 160,
              }}>
                <ShoppingCart size={16} /> Add to Cart
              </button>
              <button onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', payload: product })} style={{
                width: 44, height: 44, border: `2px solid ${isWishlisted ? '#E2462C' : '#E8E8E8'}`,
                borderRadius: 5, background: isWishlisted ? '#fff5f5' : '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Heart size={16} color={isWishlisted ? '#E2462C' : '#737373'} fill={isWishlisted ? '#E2462C' : 'none'} />
              </button>
              <button style={{ width: 44, height: 44, border: '2px solid #E8E8E8', borderRadius: 5, background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Share2 size={16} color="#737373" />
              </button>
            </div>

            {/* Meta */}
            <div style={{ borderTop: '1px solid #E8E8E8', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[['Availability', 'In Stock', '#23856D'], ['Category', product.category, '#252B42'], ['Department', product.department, '#252B42']].map(([k, v, c]) => (
                <p key={k} style={{ fontWeight: 700, fontSize: 14, color: '#737373', margin: 0 }}>
                  {k}: <span style={{ color: c }}>{v}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ borderBottom: '1px solid #E8E8E8', marginBottom: 24, display: 'flex', gap: 0 }}>
          {['description', 'reviews', 'shipping'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '12px 24px', border: 'none', background: 'transparent', cursor: 'pointer',
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, letterSpacing: '0.2px',
              color: activeTab === tab ? '#23A6F0' : '#737373',
              borderBottom: `2px solid ${activeTab === tab ? '#23A6F0' : 'transparent'}`,
              marginBottom: -1, textTransform: 'capitalize', transition: 'color 0.15s',
            }}>
              {tab}
            </button>
          ))}
        </div>
        <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '24px', maxWidth: 680, marginBottom: 60 }}>
          {activeTab === 'description' && `${product.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.`}
          {activeTab === 'reviews' && `${product.reviews} verified reviews. Customers love the quality and fit. Average rating: ${product.rating}/5 stars.`}
          {activeTab === 'shipping' && 'Free shipping on orders over $50. Standard delivery 3-5 business days. Express delivery available at checkout.'}
        </p>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 style={{ fontWeight: 700, fontSize: 24, color: '#252B42', marginBottom: 24 }}>Related Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(183px, 1fr))', gap: 30 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
