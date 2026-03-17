import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';

// Figma: desktop-footer-6, order:7
// Total height: 488px, bg #FFFFFF
//
// Band 1 — top bar:  bg #FAFAFA, height 142px, container 1050px, padding 40px 0
//   Row: gap 577.5px — logo (h3 24px/700/#252B42) + social icons (24px/#23A6F0, gap 20px)
//   Divider: border 1px solid #E6E6E6, width 1057px
//
// Band 2 — links:   bg #FFFFFF, height 272px, container 1050px, padding 50px 0
//   Row: gap 30px, height 170px, 4 link cols + newsletter col
//   Col headings: h5 16px/700/#252B42/ls 0.1px, gap 20px
//   Links: 14px/700/#737373/ls 0.2px, gap 10px
//   Newsletter: width 321px, gap 20px
//     Input group height 58px: input bg #F9F9F9 border 1px #E6E6E6 radius 5px
//       placeholder: 14px/400/#737373, left 20px
//       btn: bg #23A6F0, border-radius 0 5px 5px 0, width 117px
//       btn text: 14px/400/#FFFFFF, centered
//     Form-text: 12px/400/#737373
//
// Band 3 — bottom:  bg #FAFAFA, height 74px, padding 25px 0
//   Copyright: h6 14px/700/#737373/ls 0.2px, width 336px

const COLS = [
  {
    title: 'Company Info',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Legal',
    links: ['About Us', 'Carrier', 'We are hiring', 'Blog'],
  },
  {
    title: 'Features',
    links: ['Business Marketing', 'User Analytic', 'Live Chat', 'Unlimited Support'],
  },
  {
    title: 'Resources',
    links: ['IOS & Android', 'Watch a Demo', 'Customers', 'API'],
  },
];

const LINK_STYLE = {
  fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
  lineHeight: '24px', letterSpacing: '0.2px', color: '#737373',
  textDecoration: 'none', display: 'block',
  transition: 'color 0.2s',
};

const H5_STYLE = {
  fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16,
  lineHeight: '24px', letterSpacing: '0.1px', color: '#252B42',
  margin: 0,
};

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Subscribed successfully!');
    setEmail('');
  };

  return (
    <footer style={{ width: '100%', background: '#FFFFFF' }}>

      {/* ── Band 1: Top bar — bg #FAFAFA, height 142px ── */}
      <div style={{ width: '100%', background: '#FAFAFA' }}>
        {/* Container: width 1050px, padding 40px 0 */}
        <div style={{
          maxWidth: 1050, margin: '0 auto',
          padding: '40px 0',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        }}>
          {/* Row: logo + social, gap 577.5px */}
          <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            gap: 'clamp(24px, 40vw, 577.5px)',
            width: '100%',
          }}>
            {/* Logo — h3 24px/700/#252B42/ls 0.1px */}
            <Link to="/" style={{ textDecoration: 'none' }}>
              <span style={{
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
                lineHeight: '32px', letterSpacing: '0.1px', color: '#252B42',
              }}>
                Bandage
              </span>
            </Link>

            {/* Social icons — 24px, #23A6F0, gap 20px */}
            <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 20, width: 112, height: 24 }}>
              {[
                { Icon: Facebook,  href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Twitter,   href: '#' },
              ].map(({ Icon, href }) => (
                <a key={href + Icon.displayName} href={href}
                  style={{ width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                >
                  <Icon size={24} color="#23A6F0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider — border 1px #E6E6E6, width 1057px, centered */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <hr style={{ width: 1057, border: 'none', borderTop: '1px solid #E6E6E6', margin: 0 }} />
        </div>
      </div>

      {/* ── Band 2: Links + Newsletter — bg #FFFFFF, height 272px ── */}
      <div style={{ width: '100%', background: '#FFFFFF' }}>
        {/* Container: width 1050px, padding 50px 0 */}
        <div style={{
          maxWidth: 1050, margin: '0 auto',
          padding: '50px 0',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        }}>
          {/* Row: gap 30px, height 170px */}
          <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'flex-start',
            gap: 30, width: '100%', flexWrap: 'wrap',
          }}>

            {/* 4 link columns */}
            {COLS.map(col => (
              <div key={col.title} style={{
                display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                gap: 20, minWidth: 148, height: 170,
              }}>
                {/* Heading h5 */}
                <h5 style={H5_STYLE}>{col.title}</h5>
                {/* Links — gap 10px */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map(link => (
                    <Link
                      key={link} to="#"
                      style={LINK_STYLE}
                      onMouseEnter={e => e.currentTarget.style.color = '#23A6F0'}
                      onMouseLeave={e => e.currentTarget.style.color = '#737373'}
                    >
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* Newsletter col — width 321px, gap 20px */}
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
              gap: 20, width: 321,
            }}>
              {/* Heading h5 */}
              <h5 style={H5_STYLE}>Get In Touch</h5>

              {/* custom-form-group-subscribe — width 321, height 87 */}
              <div style={{ width: 321, height: 87, position: 'relative' }}>

                {/* input-group — height 58px */}
                <form onSubmit={handleSubscribe} style={{ position: 'absolute', height: 58, left: 0, right: 0, top: 0, display: 'flex' }}>
                  {/* Input: bg #F9F9F9, border 1px #E6E6E6, radius 5px */}
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={{
                      flex: 1,
                      background: '#F9F9F9',
                      border: '1px solid #E6E6E6',
                      borderRight: 'none',
                      borderRadius: '5px 0 0 5px',
                      paddingLeft: 20,
                      fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
                      lineHeight: '28px', letterSpacing: '0.2px', color: '#737373',
                      outline: 'none',
                      boxSizing: 'border-box',
                    }}
                  />
                  {/* Button: bg #23A6F0, border-radius 0 5px 5px 0, width 117px */}
                  <button
                    type="submit"
                    style={{
                      width: 117,
                      background: '#23A6F0',
                      border: '1px solid #E6E6E6',
                      borderRadius: '0 5px 5px 0',
                      cursor: 'pointer',
                      fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
                      lineHeight: '28px', letterSpacing: '0.2px', color: '#FFFFFF',
                      textAlign: 'center',
                      transition: 'background 0.2s',
                      flexShrink: 0,
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#1a8fd1'}
                    onMouseLeave={e => e.currentTarget.style.background = '#23A6F0'}
                  >
                    Subscribe
                  </button>
                </form>

                {/* form-text — 12px/400/#737373, bottom */}
                <span style={{
                  position: 'absolute', left: 2, bottom: 0,
                  width: 155, height: 28,
                  fontFamily: 'Montserrat', fontWeight: 400, fontSize: 12,
                  lineHeight: '28px', letterSpacing: '0.2px', color: '#737373',
                }}>
                  Lore imp sum dolor Amit
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ── Band 3: Bottom bar — bg #FAFAFA, height 74px ── */}
      <div style={{ width: '100%', background: '#FAFAFA', height: 74 }}>
        {/* Container: width 1050px, padding 25px 0 */}
        <div style={{
          maxWidth: 1050, margin: '0 auto',
          padding: '25px 0',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        }}>
          {/* Copyright — h6 14px/700/#737373/ls 0.2px, width 336px */}
          <span style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
            lineHeight: '24px', letterSpacing: '0.2px', color: '#737373',
            width: 336,
          }}>
            Made With Love By Finland All Right Reserved
          </span>
        </div>
      </div>

    </footer>
  );
}
