import { useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ChevronDown, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mockData';

const F = { fontFamily: 'Montserrat, sans-serif' };
const inp = { border: '1px solid #E8E8E8', borderRadius: 5, padding: '8px 14px', fontSize: 14, ...F, outline: 'none', color: '#252B42', background: '#fff' };

export default function ShopPage() {
  const dispatch = useDispatch();
  const { filter } = useSelector(s => s.products);
  const [view, setView] = useState('grid');
  const [priceMax, setPriceMax] = useState(60);
  const setFilter = (p) => dispatch({ type: 'SET_FILTER', payload: p });

  const filtered = useMemo(() => {
    let list = [...products];
    if (filter.category !== 'all') list = list.filter(p => p.category === filter.category);
    if (filter.search) list = list.filter(p => p.name.toLowerCase().includes(filter.search.toLowerCase()));
    list = list.filter(p => p.price <= priceMax);
    if (filter.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (filter.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (filter.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [filter, priceMax]);

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', ...F }}>

      {/* Breadcrumb */}
      <div style={{ background: '#FAFAFA', padding: '40px 0', textAlign: 'center', borderBottom: '1px solid #E8E8E8' }}>
        <h1 style={{ fontWeight: 700, fontSize: 24, color: '#252B42', marginBottom: 8 }}>Shop</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#252B42', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#BDBDBD' }}>›</span>
          <span>Shop</span>
        </div>
      </div>

      <div style={{ maxWidth: 1185, margin: '0 auto', padding: '40px 24px', display: 'flex', gap: 30, alignItems: 'flex-start' }}>

        {/* Sidebar */}
        <aside style={{ width: 210, flexShrink: 0, background: '#fff', border: '1px solid #E8E8E8', borderRadius: 5, padding: 20 }}>
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', letterSpacing: '0.1px', marginBottom: 12 }}>Category</h3>
            {categories.map(cat => (
              <button key={cat.id} onClick={() => setFilter({ category: cat.id })} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '7px 10px', marginBottom: 3, borderRadius: 4, border: 'none', cursor: 'pointer',
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, letterSpacing: '0.2px',
                background: filter.category === cat.id ? 'rgba(35,166,240,0.08)' : 'transparent',
                color: filter.category === cat.id ? '#23A6F0' : '#737373',
              }}>
                {cat.label}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', letterSpacing: '0.1px', marginBottom: 12 }}>Price Range</h3>
            <input type="range" min="0" max="60" value={priceMax} onChange={e => setPriceMax(+e.target.value)}
              style={{ width: '100%', accentColor: '#23A6F0', marginBottom: 8 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 13, color: '#737373' }}>
              <span>$0</span><span>${priceMax}</span>
            </div>
          </div>

          <div>
            <h3 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', letterSpacing: '0.1px', marginBottom: 12 }}>Department</h3>
            {['All', 'Men', 'Women', 'Accessories', 'Shoes'].map(d => (
              <label key={d} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, cursor: 'pointer', fontWeight: 600, fontSize: 14, color: '#737373' }}>
                <input type="checkbox" defaultChecked={d === 'All'} style={{ accentColor: '#23A6F0' }} />
                {d}
              </label>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 14, color: '#737373' }}>
              Showing <strong style={{ color: '#252B42' }}>{filtered.length}</strong> results
            </span>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Search products..." value={filter.search}
                onChange={e => setFilter({ search: e.target.value })}
                style={{ ...inp, width: 190 }} />
              <div style={{ position: 'relative' }}>
                <select value={filter.sort} onChange={e => setFilter({ sort: e.target.value })}
                  style={{ ...inp, paddingRight: 30, appearance: 'none', cursor: 'pointer' }}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating">Best Rating</option>
                </select>
                <ChevronDown size={12} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#737373', pointerEvents: 'none' }} />
              </div>
              <div style={{ display: 'flex', border: '1px solid #E8E8E8', borderRadius: 5, overflow: 'hidden' }}>
                {[['grid', Grid], ['list', List]].map(([v, Icon]) => (
                  <button key={v} onClick={() => setView(v)} style={{
                    padding: '8px 10px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center',
                    background: view === v ? '#23A6F0' : '#fff', color: view === v ? '#fff' : '#737373',
                  }}>
                    <Icon size={14} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products */}
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0' }}>
              <p style={{ fontWeight: 700, fontSize: 18, color: '#737373', marginBottom: 16 }}>No products found</p>
              <button onClick={() => { setFilter({ category: 'all', search: '' }); setPriceMax(60); }}
                style={{ fontWeight: 700, fontSize: 14, color: '#23A6F0', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                Clear filters
              </button>
            </div>
          ) : view === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(183px, 1fr))', gap: 30 }}>
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {filtered.map(p => <ListRow key={p.id} product={p} dispatch={dispatch} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ListRow({ product, dispatch }) {
  return (
    <div style={{ display: 'flex', gap: 20, background: '#fff', border: '1px solid #E8E8E8', borderRadius: 5, padding: 16 }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.08)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
      <img src={product.image} alt={product.name} style={{ width: 80, height: 100, objectFit: 'cover', borderRadius: 4, flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontWeight: 700, fontSize: 12, color: '#737373', marginBottom: 4 }}>{product.department}</p>
          <h3 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', marginBottom: 6 }}>{product.name}</h3>
          <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '20px' }}>{product.description}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ fontWeight: 700, fontSize: 16, color: '#BDBDBD', textDecoration: 'line-through' }}>${product.oldPrice.toFixed(2)}</span>
            <span style={{ fontWeight: 700, fontSize: 16, color: '#23856D' }}>${product.price.toFixed(2)}</span>
          </div>
          <button onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
            style={{ background: '#23A6F0', color: '#fff', border: 'none', borderRadius: 5, padding: '10px 24px', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
