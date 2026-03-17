import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, Heart, Search, Phone, Mail, Menu, X, ChevronDown, User } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useSelector(s => s.cart.items.length);
  const wishCount = useSelector(s => s.wishlist.items.length);

  return (
    <header style={{ width: '100%', fontFamily: 'Montserrat, sans-serif' }}>

      {/* ── TOP BAR ── bg #252B42, height 58px */}
      <div style={{
        background: '#252B42',
        height: 58,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
      }}>
        {/* Left: phone + email */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <a href="tel:2255550118" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <Phone size={16} color="#FFFFFF" strokeWidth={2} />
            <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#FFFFFF' }}>
              (225) 555-0118
            </span>
          </a>
          <a href="mailto:michelle.rivera@example.com" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <Mail size={16} color="#FFFFFF" strokeWidth={2} />
            <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#FFFFFF' }}>
              michelle.rivera@example.com
            </span>
          </a>
        </div>

        {/* Center: promo */}
        <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#FFFFFF', whiteSpace: 'nowrap' }}>
          Follow Us and get a chance to win{' '}
          <span style={{ color: '#23A6F0', fontWeight: 700 }}>80% off</span>
        </span>

        {/* Right: Follow Us + social icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#FFFFFF' }}>
            Follow Us :
          </span>
          {/* Instagram */}
          <a href="#" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          {/* YouTube */}
          <a href="#" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
          {/* Facebook */}
          <a href="#" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          {/* Twitter/X */}
          <a href="#" style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* ── MAIN NAV ── bg #FFFFFF, height 80px */}
      <nav style={{
        background: '#FFFFFF',
        borderBottom: '1px solid #E8E8E8',
        height: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
      }}>

        {/* Logo */}
        <Link to="/" style={{
          fontFamily: 'Montserrat', fontWeight: 800, fontSize: 28,
          lineHeight: '32px', letterSpacing: '-0.5px', color: '#252B42',
          textDecoration: 'none', flexShrink: 0,
        }}>
          Bandage
        </Link>

        {/* Desktop nav links */}
        <ul style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 20, listStyle: 'none', margin: 0, padding: 0 }}>
          {[
            { label: 'Home', path: '/' },
            { label: 'Shop', path: '/shop', arrow: true },
            { label: 'About', path: '/about' },
            { label: 'Blog', path: '/blog' },
            { label: 'Contact', path: '/contact' },
            { label: 'Pages', path: '#', arrow: true },
          ].map(({ label, path, arrow }) => (
            <li key={label}>
              <Link to={path} style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontFamily: 'Montserrat',
                fontWeight: 700, fontSize: 14,
                lineHeight: '24px', letterSpacing: '0.2px',
                color: '#737373',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.color = '#252B42'}
                onMouseLeave={e => e.currentTarget.style.color = '#737373'}
              >
                {label}
                {arrow && <ChevronDown size={14} color="#737373" strokeWidth={2.5} />}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          {/* Login / Register */}
          <Link to="/login" style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 12px',
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
            lineHeight: '24px', letterSpacing: '0.2px', color: '#23A6F0',
            textDecoration: 'none', whiteSpace: 'nowrap',
          }}>
            <User size={16} color="#23A6F0" strokeWidth={2} />
            Login / Register
          </Link>

          {/* Search */}
          <button style={{ padding: '8px 10px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <Search size={20} color="#23A6F0" strokeWidth={2} />
          </button>

          {/* Cart */}
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 10px', textDecoration: 'none', position: 'relative' }}>
            <ShoppingCart size={20} color="#23A6F0" strokeWidth={2} />
            {cartCount > 0 && (
              <span style={{
                minWidth: 18, height: 18, borderRadius: 9,
                background: '#23A6F0', color: '#fff',
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 11,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 4px',
              }}>{cartCount}</span>
            )}
          </Link>

          {/* Wishlist */}
          <button style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 10px', background: 'transparent', border: 'none', cursor: 'pointer' }}>
            <Heart size={20} color="#23A6F0" strokeWidth={2} />
            {wishCount > 0 && (
              <span style={{
                minWidth: 18, height: 18, borderRadius: 9,
                background: '#23A6F0', color: '#fff',
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 11,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '0 4px',
              }}>{wishCount}</span>
            )}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none', padding: '8px', background: 'transparent', border: 'none', cursor: 'pointer' }}
            id="mobile-menu-btn"
          >
            {menuOpen ? <X size={24} color="#252B42" /> : <Menu size={24} color="#252B42" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: '#fff', borderBottom: '1px solid #E8E8E8', padding: '8px 24px 16px' }}>
          {[['Home', '/'], ['Shop', '/shop'], ['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact'], ['Login', '/login']].map(([label, path]) => (
            <Link key={label} to={path} onClick={() => setMenuOpen(false)} style={{
              display: 'block', padding: '10px 0', borderBottom: '1px solid #F0F0F0',
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, color: '#737373', textDecoration: 'none',
            }}>
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
