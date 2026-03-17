
import { Link, useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Target, BarChart2, TrendingUp, Heart, ShoppingCart, Eye, Star, Tag, Calendar, ArrowRight, BookOpen, BookMarked } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, posts, featuredPosts } from '../data/mockData';

// ── Hero ──────────────────────────────────────────────────────────────────────
// Exact values from Figma:
//   gradient: linear-gradient(90deg, #96E9FB 0%, #ABECD6 100%)
//   border-radius: 20px, max-width: 1292px
//   eyebrow h5: 16px, 700, #2A7CC7
//   h1: 58px, 700, #252B42, line-height 80px
//   subtitle h4: 20px, 400, #737373, line-height 30px
//   CTA: bg #23A6F0, border-radius 5px, padding 15px 40px
//   CTA text h3: 24px, 700, #FFFFFF
//   Decorative circles: #FFFFFF and #977DF4
function Hero() {
  return (
    <section style={{ width: '100%', background: '#FAFAFA', padding: '24px' }}>
      <div style={{
        width: '100%', maxWidth: 1292, margin: '0 auto',
        minHeight: 540,
        background: 'linear-gradient(90deg, #96E9FB 0%, #ABECD6 100%)',
        borderRadius: 20, position: 'relative', overflow: 'hidden',
        display: 'flex', flexDirection: 'row', alignItems: 'center',
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', right: '8%', top: '5%', width: 500, height: 500, borderRadius: '50%', background: 'rgba(255,255,255,0.45)', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'absolute', left: '38%', top: '8%', width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.55)', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'absolute', right: '6%', top: '46%', width: 31, height: 31, borderRadius: '50%', background: '#FFFFFF', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'absolute', right: '4%', top: '27%', width: 15, height: 15, borderRadius: '50%', background: '#977DF4', pointerEvents: 'none', zIndex: 0 }} />
        <div style={{ position: 'absolute', left: '13%', bottom: '20%', width: 15, height: 15, borderRadius: '50%', background: '#977DF4', pointerEvents: 'none', zIndex: 0 }} />

        {/* Left text col */}
        <div style={{
          position: 'relative', zIndex: 2,
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          gap: 30,
          paddingLeft: 'clamp(32px, 16%, 206px)',
          paddingTop: 60, paddingBottom: 60,
          width: '46%', flexShrink: 0,
        }}>
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16, lineHeight: '24px', letterSpacing: '0.1px', color: '#2A7CC7' }}>
            SUMMER 2024
          </span>
          <h1 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 'clamp(32px, 4.5vw, 58px)', lineHeight: 1.38, letterSpacing: '0.2px', color: '#252B42', margin: 0, whiteSpace: 'pre-line' }}>
            {'NEW COLLECTION'}
          </h1>
          <p style={{ fontFamily: 'Montserrat', fontWeight: 400, fontSize: 'clamp(14px, 1.5vw, 20px)', lineHeight: '30px', letterSpacing: '0.2px', color: '#737373', margin: 0, maxWidth: 376 }}>
            We know how much it matters in what you wear, and how important these details can be.
          </p>
          <div>
            <Link to="/shop" style={{
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: '#23A6F0', borderRadius: 5, padding: '15px 40px',
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
              lineHeight: '32px', letterSpacing: '0.1px', color: '#FFFFFF',
              textDecoration: 'none', transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = '#1a8fd1'}
              onMouseLeave={e => e.currentTarget.style.background = '#23A6F0'}
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Right image col */}
        <div style={{ flex: 1, position: 'relative', alignSelf: 'stretch', zIndex: 1, minWidth: 0 }}>
          <img src="/hero-model.png" alt="New Collection" style={{
            position: 'absolute', bottom: 0, right: 0,
            height: '110%', width: 'auto',
            objectFit: 'contain', objectPosition: 'bottom right',
            mixBlendMode: 'screen',
          }} />
        </div>
      </div>
    </section>
  );
}


// ── Brand Logos — Figma: desktop-clients-1, height 175px, bg #FFFFFF ─────────
function BrandLogos() {
  const BrandIcon = ({ children, label }) => (
    <div title={label} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      filter: 'grayscale(1) brightness(0) invert(0.72)',
      transition: 'filter 0.2s', cursor: 'pointer',
    }}
      onMouseEnter={e => e.currentTarget.style.filter = 'grayscale(1) brightness(0) invert(0.5)'}
      onMouseLeave={e => e.currentTarget.style.filter = 'grayscale(1) brightness(0) invert(0.72)'}
    >
      {children}
    </div>
  );

  return (
    <section style={{
      width: '100%', height: 175, background: '#FFFFFF',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderTop: '1px solid #F0F0F0', borderBottom: '1px solid #F0F0F0',
    }}>
      <div style={{
        maxWidth: 1050, width: '100%',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 60px',
      }}>
        {/* Hooli */}
        <BrandIcon label="Hooli">
          <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: 28, color: '#252B42', letterSpacing: '-1px' }}>hooli</span>
        </BrandIcon>

        {/* Lyft */}
        <BrandIcon label="Lyft">
          <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }}>
            <path d="M4.38 15.883c.036.042.125.135.125.135s-.094.059-.152.086a3.046 3.046 0 0 1-1.28.285c-1.647 0-2.476-1.284-2.476-2.606 0-1.398.94-2.56 2.348-2.56.272 0 .525.046.758.119l-.117 1.063a1.407 1.407 0 0 0-.668-.167c-.7 0-1.202.518-1.202 1.32 0 .81.483 1.489 1.22 1.489.285 0 .576-.072.815-.2zm1.617-4.657H7.21v1.617h.742v.96H7.21v1.38c0 .46.158.644.55.644.12 0 .238-.012.343-.036v.985a3.046 3.046 0 0 1-.774.09c-.966 0-1.34-.446-1.34-1.386v-1.678H5.2v-.96h.797V11.226zm4.153 4.647c0 .8-.616 1.315-1.553 1.315-.933 0-1.553-.516-1.553-1.315v-.016c0-.793.62-1.307 1.553-1.307.94 0 1.553.514 1.553 1.307v.016zm-1.097-.008c0-.367-.179-.648-.456-.648-.272 0-.456.281-.456.648v.01c0 .37.178.65.456.65.272 0 .456-.28.456-.65v-.01zm6.196-2.47h-1.32l-.51 2.16-.608-2.16h-1.025l-.605 2.16-.51-2.16H11.17l1.092 3.476h1.082l.614-2.072.613 2.072h1.082zm1.71 2.478c0 .8-.617 1.315-1.553 1.315-.94 0-1.553-.516-1.553-1.315v-.016c0-.793.614-1.307 1.553-1.307.933 0 1.553.514 1.553 1.307v.016zm-1.097-.008c0-.367-.179-.648-.456-.648-.278 0-.456.281-.456.648v.01c0 .37.178.65.456.65.272 0 .456-.28.456-.65v-.01zm3.83-1.512c-.147-.032-.25-.041-.374-.041-.553 0-.874.335-.874.946v2.111h-1.22V11.39h1.174v.56c.217-.42.6-.628 1.082-.628.085 0 .166.008.212.018v1.023z" fill="#252B42"/>
          </svg>
        </BrandIcon>

        {/* Feather brand */}
        <BrandIcon label="Brand">
          <svg viewBox="0 0 24 24" style={{ width: 44, height: 44 }} fill="#252B42">
            <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5l6.74-6.76zM16 13H11V8l5 5zm-8 4v-2.5l7-7 2.5 2.5-7 7H8z"/>
          </svg>
        </BrandIcon>

        {/* Stripe */}
        <BrandIcon label="Stripe">
          <svg viewBox="0 0 24 24" style={{ width: 56, height: 56 }}>
            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" fill="#252B42"/>
          </svg>
        </BrandIcon>

        {/* AWS */}
        <BrandIcon label="AWS">
          <svg viewBox="0 0 80 40" style={{ width: 72, height: 36 }}>
            <text x="0" y="28" style={{ fontFamily: 'Arial Black, sans-serif', fontWeight: 900, fontSize: 26, fill: '#252B42', letterSpacing: '2px' }}>aws</text>
            <path d="M4 34 Q40 44 76 34" stroke="#252B42" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <polygon points="72,31 80,34 72,37" fill="#252B42"/>
          </svg>
        </BrandIcon>

        {/* Reddit */}
        <BrandIcon label="Reddit">
          <svg viewBox="0 0 24 24" style={{ width: 44, height: 44 }}>
            <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" fill="#252B42"/>
          </svg>
        </BrandIcon>
      </div>
    </section>
  );
}


const OVERLAY = 'rgba(45, 139, 192, 0.75)';
const BTN_STYLE = {
  boxSizing: 'border-box',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  padding: '15px 40px', width: 198, height: 52,
  border: '1px solid #FFFFFF', borderRadius: 5,
  fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
  lineHeight: '22px', letterSpacing: '0.2px', color: '#FFFFFF',
  textDecoration: 'none', whiteSpace: 'nowrap', background: 'transparent',
  transition: 'background 0.2s, color 0.2s', cursor: 'pointer',
};

function BannerButton({ to }) {
  return (
    <Link to={to} style={BTN_STYLE}
      onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#252B42'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#fff'; }}>
      EXPLORE ITEMS
    </Link>
  );
}

function FeaturedBanners() {
  const imgs = [
    '812e38457d0cc7c0071c4e5eb3752a437fda3d0d.png',
    '458786e9d5e9865170a32e0687f0a17d8581b9c8.png',
    '81b40a6bad298edf330ec5747ae93edc6118ce4a.png',
  ];

  return (
    // Section: bg #FFFFFF, height 732px
    <section style={{ width: '100%', background: '#FFFFFF', flexShrink: 0 }}>
      {/* Container: max-width 1185px, padding 80px 0 */}
      <div style={{ maxWidth: 1185, margin: '0 auto', padding: '80px 0' }}>
        {/* Row: gap 15px, height 572px */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', gap: 15, width: '100%' }}>

          {/* ── Left card: width 611px, height 572px ── */}
          <div style={{ flex: '0 0 52%', maxWidth: 611, height: 572, position: 'relative', background: '#FFFFFF', overflow: 'hidden' }}>
            {/* Full bleed image */}
            <img src={imgs[0]} alt="Top Product Of The Week"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            {/* card-content overlay: height 238px, bottom aligned */}
            <div style={{
              position: 'absolute', left: 0, right: 192, bottom: 0,
              height: 238, background: OVERLAY,
            }}>
              {/* Title h3: 24px/700, left 66, top 60 */}
              <h3 style={{
                position: 'absolute', left: 66, top: 60,
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
                lineHeight: '32px', letterSpacing: '0.1px', color: '#FFFFFF',
                margin: 0, width: 192,
              }}>
                Top Product Of<br />The Week
              </h3>
              {/* Button: left 66.5, top 144 */}
              <div style={{ position: 'absolute', left: 66.5, top: 144 }}>
                <BannerButton to="/shop" />
              </div>
            </div>
          </div>

          {/* ── Right column: width 557px, two stacked cards ── */}
          <div style={{ flex: '0 0 47%', maxWidth: 557, height: 572, position: 'relative' }}>

            {/* Right-top card: height 289px, top 0 */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 289, background: '#FFFFFF', overflow: 'hidden' }}>
              <img src={imgs[1]} alt="Top Product Of The Week"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              {/* card-content: width 347px, height 173px, bottom */}
              <div style={{
                position: 'absolute', left: 0, bottom: 0,
                width: 347, height: 173, background: OVERLAY,
              }}>
                {/* Title h4: 20px/400, left 36, top 40 */}
                <h4 style={{
                  position: 'absolute', left: 36, top: 40,
                  fontFamily: 'Montserrat', fontWeight: 400, fontSize: 20,
                  lineHeight: '30px', letterSpacing: '0.2px', color: '#FFFFFF',
                  margin: 0, width: 260,
                }}>
                  Top Product Of The Week
                </h4>
                {/* Button: left 36.5, top 92 */}
                <div style={{ position: 'absolute', left: 36.5, top: 92 }}>
                  <BannerButton to="/shop" />
                </div>
              </div>
            </div>

            {/* Right-bottom card: height 261px, top 311px (22px gap) */}
            <div style={{ position: 'absolute', left: 0, right: 0, top: 311, height: 261, background: '#FFFFFF', overflow: 'hidden' }}>
              <img src={imgs[2]} alt="Top Product Of The Week"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              {/* card-content: height 153px, left 0, right 198, bottom */}
              <div style={{
                position: 'absolute', left: 0, right: 198, bottom: 0,
                height: 153, background: OVERLAY,
              }}>
                {/* Title h4: 20px/400, left 36, top 28 */}
                <h4 style={{
                  position: 'absolute', left: 36, top: 28,
                  fontFamily: 'Montserrat', fontWeight: 400, fontSize: 20,
                  lineHeight: '30px', letterSpacing: '0.2px', color: '#FFFFFF',
                  margin: 0, width: 260,
                }}>
                  Top Product Of The Week
                </h4>
                {/* Button: left 36.5, top 78 */}
                <div style={{ position: 'absolute', left: 36.5, top: 78 }}>
                  <BannerButton to="/shop" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

// ── Section Header (reusable) ─────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 48 }}>
      <p style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#23A6F0', marginBottom: 10 }}>{eyebrow}</p>
      <h2 style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24, lineHeight: '32px', letterSpacing: '0.1px', color: '#252B42', marginBottom: 10 }}>{title}</h2>
      {subtitle && <p style={{ fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14, lineHeight: '20px', color: '#737373', maxWidth: 460, margin: '0 auto' }}>{subtitle}</p>}
    </div>
  );
}

// ── Bestseller Products ───────────────────────────────────────────────────────
// Figma: desktop-product-cards-21, order:3
//   Section:   width 1440px, height 1241px, bg #FFFFFF
//   Container: width 1124px, padding 80px 0, gap 24px, centered
//   Header row: width 692px, height 102px
//     Eyebrow h4: 20px/400/#737373/ls 0.2px/center
//     Title  h3: 24px/700/#252B42/ls 0.1px/center
//     Subtitle:  14px/400/#737373/ls 0.2px/center
//   Product rows: 2 rows, gap 19px between rows
//     Each row: gap 30px, 5 cards × width 183px
//   Load more btn: border 1px solid #23A6F0, radius 5px, pad 15px 40px
//     width 256px, height 52px, text 14px/700/#23A6F0
function Bestsellers() {
  return (
    <section style={{ width: '100%', background: '#FFFFFF', flexShrink: 0 }}>
      {/* Container: max-width 1124px, padding 80px 0, gap 24px */}
      <div style={{
        maxWidth: 1124, margin: '0 auto',
        padding: '80px 0',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24,
      }}>

        {/* Section header row — width 692px */}
        <div style={{ width: '100%', maxWidth: 692, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          {/* Eyebrow h4 — 20px/400/#737373 */}
          <h4 style={{
            fontFamily: 'Montserrat', fontWeight: 400, fontSize: 20,
            lineHeight: '30px', letterSpacing: '0.2px', color: '#737373',
            textAlign: 'center', margin: 0,
          }}>
            Featured Products
          </h4>
          {/* Title h3 — 24px/700/#252B42 */}
          <h3 style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
            lineHeight: '32px', letterSpacing: '0.1px', color: '#252B42',
            textAlign: 'center', margin: 0,
          }}>
            BESTSELLER PRODUCTS
          </h3>
          {/* Subtitle — 14px/400/#737373 */}
          <p style={{
            fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
            lineHeight: '20px', letterSpacing: '0.2px', color: '#737373',
            textAlign: 'center', margin: 0, maxWidth: 347,
          }}>
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* Single grid — loops over all products with one ProductCard component */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 183px)',
          gap: '19px 30px',
          justifyContent: 'center',
          width: '100%',
          padding: '8px 24px',
          boxSizing: 'border-box',
        }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>

        {/* Load more button — width 256px, height 52px, border 1px #23A6F0, radius 5px, pad 15px 40px */}
        <Link
          to="/shop"
          style={{
            boxSizing: 'border-box',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            padding: '15px 40px',
            width: 256, height: 52,
            border: '1px solid #23A6F0', borderRadius: 5,
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
            lineHeight: '22px', letterSpacing: '0.2px', color: '#23A6F0',
            textDecoration: 'none', textAlign: 'center',
            transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#23A6F0'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#23A6F0'; }}
        >
          LOAD MORE PRODUCTS
        </Link>
      </div>
    </section>
  );
}

// ── About Split — "We love what we do" ───────────────────────────────────────
// Figma: desktop-content-7, order:4
//   Section:   width 1440px, height 658px, bg #FFFFFF
//   Container: width 1050px, padding 80px 0, centered
//   Row:       gap 90px, height 498px, align-items center
//   Left col:  width 513px, height 498px, gap 30px (two images side by side)
//     img-left:  width 217px, height 498px, left 0
//     img-right: width 280px, height 498px, left 233px
//   Right col: width 447px, height 246px, gap 16px
//     Eyebrow h5: 16px/700/#23A6F0/ls 0.1px
//     Title  h2: 40px/700/#252B42/lh 50px/ls 0.2px
//     Paragraph: 14px/400/#737373/lh 20px/ls 0.2px, width 351px
function AboutSplit() {
  return (
    <section style={{ width: '100%', background: '#FFFFFF', flexShrink: 0 }}>
      {/* Container: width 1050px, padding 80px 0 */}
      <div style={{
        maxWidth: 1050, margin: '0 auto',
        padding: '80px 0',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
      }}>
        {/* Row: gap 90px, height 498px, align center */}
        <div style={{
          display: 'flex', flexDirection: 'row', alignItems: 'center',
          gap: 90, width: '100%',
          flexWrap: 'wrap',
        }}>

          {/* Left col — width 513px, height 498px, two images gap 30px */}
          <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'flex-start',
            gap: 30,
            width: 513, height: 498,
            flexShrink: 0, position: 'relative', overflow: 'hidden',
          }}>
            {/* Left image: width 217px, height 498px */}
            <img
              src="7e902282946c71109661dfcd96fe9458abbd0e5b.jpg"
              alt=""
              style={{ width: 217, height: 498, objectFit: 'cover', flexShrink: 0 }}
            />
            {/* Right image: width 280px, height 498px */}
            <img
              src="ca3428bbb53263f3cb265f6e0a1129f5afc25e74.jpg"
              alt=""
              style={{ width: 280, height: 498, objectFit: 'cover', flexShrink: 0 }}
            />
          </div>

          {/* Right col — width 447px, height 246px, gap 16px */}
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
            gap: 16,
            width: 447, height: 246,
            flexShrink: 0,
          }}>
            {/* Eyebrow h5 — 16px/700/#23A6F0/ls 0.1px */}
            <h5 style={{
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16,
              lineHeight: '24px', letterSpacing: '0.1px', color: '#23A6F0',
              margin: 0, width: 153, height: 24,
            }}>
              SUMMER 2024
            </h5>

            {/* Title h2 — 40px/700/#252B42/lh 50px/ls 0.2px */}
            <h2 style={{
              fontFamily: 'Montserrat', fontWeight: 700, fontSize: 40,
              lineHeight: '50px', letterSpacing: '0.2px', color: '#252B42',
              margin: 0, width: 431, height: 50,
            }}>
              We love what we do
            </h2>

            {/* Paragraph — 14px/400/#737373/lh 20px/ls 0.2px, width 351, height 140 */}
            <p style={{
              fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
              lineHeight: '20px', letterSpacing: '0.2px', color: '#737373',
              margin: 0, width: 351, height: 140,
            }}>
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics and
              electromagnetism resulted in the development of quantum mechanics.
              Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

// ── Services / Features ───────────────────────────────────────────────────────
// Figma: desktop-features-12, order:5
//   Section:   width 1440px, height 632px, bg #FFFFFF
//   Container: width 1050px, padding 80px 0, gap 80px
//   Header:    width 692px, gap 10px
//     Eyebrow h4: 20px/400/#737373/ls 0.2px/center
//     Title  h3: 24px/700/#252B42/ls 0.1px/center
//     Subtitle:  14px/400/#737373/ls 0.2px/center, width 347px
//   Cards row: gap 30px, height 274px, justify center
//   Each card: width 315px, padding 35px 40px, gap 20px
//     Icon:  72×72px, color #23A6F0
//       card 1: bxs-book-reader  → BookOpen
//       card 2: carbon:book      → BookMarked (tallest card h274)
//       card 3: uil:arrow-growth → TrendingUp
//     Title h3: 24px/700/#252B42/ls 0.1px, width 235px
//     Desc:     14px/400/#737373/lh 20px/ls 0.2px, width 225px (232 for card2)
function Services() {
  const features = [
    {
      Icon: BookOpen,
      title: 'Easy Wins',
      desc: 'Get your best looking smile now!',
      descWidth: 225, cardHeight: 254,
    },
    {
      Icon: BookMarked,
      title: 'Concrete',
      desc: 'Assurance that blocks are in the right place helping you grow your business.',
      descWidth: 232, cardHeight: 274,
    },
    {
      Icon: TrendingUp,
      title: 'Hack Growth',
      desc: 'Overcome any adversity with our help.',
      descWidth: 225, cardHeight: 254,
    },
  ];

  return (
    <section style={{ width: '100%', background: '#FFFFFF', flexShrink: 0 }}>
      {/* Container: width 1050px, padding 80px 0, gap 80px */}
      <div style={{
        maxWidth: 1050, margin: '0 auto',
        padding: '80px 0',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80,
      }}>

        {/* Header row — width 692px, gap 10px */}
        <div style={{ width: '100%', maxWidth: 692, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          {/* Eyebrow h4 — 20px/400/#737373/ls 0.2px */}
          <h4 style={{
            fontFamily: 'Montserrat', fontWeight: 400, fontSize: 20,
            lineHeight: '30px', letterSpacing: '0.2px', color: '#737373',
            textAlign: 'center', margin: 0, width: 191,
          }}>
            Featured Products
          </h4>
          {/* Title h3 — 24px/700/#252B42/ls 0.1px */}
          <h3 style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
            lineHeight: '32px', letterSpacing: '0.1px', color: '#252B42',
            textAlign: 'center', margin: 0, width: 246,
          }}>
            THE BEST SERVICES
          </h3>
          {/* Subtitle — 14px/400/#737373/ls 0.2px, width 347 */}
          <p style={{
            fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
            lineHeight: '20px', letterSpacing: '0.2px', color: '#737373',
            textAlign: 'center', margin: 0, width: 347,
          }}>
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* Cards row — gap 30px, height 274px */}
        <div style={{
          display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-start',
          gap: 30, width: 1045, flexWrap: 'wrap',
        }}>
          {features.map(({ Icon, title, desc, descWidth, cardHeight }) => (
            <div key={title} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 0,
              width: 328, height: cardHeight, flexShrink: 0,
            }}>
              {/* card: padding 35px 40px, gap 20px */}
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                padding: '35px 40px', gap: 20,
                width: 315, height: cardHeight, boxSizing: 'border-box',
              }}>
                {/* Icon — 72×72px, color #23A6F0 */}
                <div style={{
                  width: 72, height: 72,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={72} color="#23A6F0" strokeWidth={1.5} />
                </div>

                {/* Feature title h3 — 24px/700/#252B42/ls 0.1px, width 235 */}
                <h3 style={{
                  fontFamily: 'Montserrat', fontWeight: 700, fontSize: 24,
                  lineHeight: '32px', letterSpacing: '0.1px', color: '#252B42',
                  textAlign: 'center', margin: 0, width: 235, height: 32,
                }}>
                  {title}
                </h3>

                {/* Description — 14px/400/#737373/lh 20px/ls 0.2px */}
                <p style={{
                  fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
                  lineHeight: '20px', letterSpacing: '0.2px', color: '#737373',
                  textAlign: 'center', margin: 0, width: descWidth,
                }}>
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ── Featured Posts ────────────────────────────────────────────────────────────
// ── Featured Posts / Horizontal Product Cards ────────────────────────────────
// Figma: desktop-blog-2, order:6
//   Section:   width 1440px, height 744px, bg #FFFFFF
//   Container: width 1050px, padding 80px 0, gap 96px
//   Header:    eyebrow h6 14px/700/#23A6F0, title h2 40px/700/#252B42/lh 50px/ls 0.2px
//   Cards row: gap 30px, height 404px, 2 horizontal cards side by side
//   Horizontal card: width 501px, height 404px, bg #FFFFFF, flex-direction row
//     Image panel:  width 209px, height 404px (fixed)
//       Sale tag:   bg #E74040, radius 3px, pad 0 10px, 51×24px, top 20 left 20
//       Actions:    3×40px white circles, border-radius 44.79px, centered bottom 24px, gap 10px
//     Info frame:   width 292px, padding 25px 25px 35px, gap 10px
//       Top row:    category 14px/700/#23A6F0 + rating badge bg #252B42 radius 20px star #FFCE31
//       Title h5:   16px/700/#252B42/ls 0.1px, width 131px
//       Desc:       14px/400/#737373/lh 20px/ls 0.2px, width 242px, height 60px
//       Sales row:  gap 10px, icon #737373 + h6 14px/700/#737373
//       Prices:     pad 5px 3px, gap 5px — old #BDBDBD / new #23856D, both 16px/700
//       Colors:     4 dots 16px, gap 6.08px — #23A6F0 #23856D #E77C40 #252B42
//       Meta row:   padding 15px 0, 3 icon+text pairs 12px/400/#737373
//         calendar icon #23A6F0, chart icon #E77C40, area icon #23856D
//       CTA btn:    border 1px #23A6F0, radius 37px, pad 10px 20px, 141×44px, 14px/700/#23A6F0

function HorizontalProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector(s => s.wishlist.items);
  const isWishlisted = wishlist.some(i => i.id === product.id);
  const history = useHistory();

  return (
    // Card: width 501px, height 404px, flex-direction row
    <div style={{
      display: 'flex', flexDirection: 'row', alignItems: 'flex-start',
      width: 501, height: 404,
      background: '#FFFFFF', flexShrink: 0,
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'box-shadow 0.25s',
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)'}
      onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
      onClick={() => history.push(`/product/${product.id}`)}
    >
      {/* Image panel — width 209px, height 404px */}
      <div style={{ width: 209, height: 404, position: 'relative', flexShrink: 0, overflow: 'hidden' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Sale tag — bg #E74040, radius 3px, 51×24px, top 20 left 20 */}
        <div style={{
          position: 'absolute', top: 20, left: 20,
          display: 'flex', flexDirection: 'row', alignItems: 'center',
          padding: '0 10px', width: 51, height: 24,
          background: '#E74040', borderRadius: 3,
          boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
        }}>
          <span style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
            lineHeight: '24px', letterSpacing: '0.2px', color: '#FFFFFF',
            textAlign: 'center',
          }}>Sale</span>
        </div>

        {/* Action buttons — 3×40px circles, centered horizontally, bottom 24px */}
        <div style={{
          position: 'absolute',
          left: '50%', transform: 'translateX(-50%)',
          bottom: 24,
          display: 'flex', flexDirection: 'row', gap: 10,
          width: 140, height: 40,
        }}
          onClick={e => e.stopPropagation()}
        >
          {/* Wishlist */}
          <button
            onClick={e => { e.stopPropagation(); dispatch({ type: 'TOGGLE_WISHLIST', payload: product }); }}
            style={{
              width: 40, height: 40, borderRadius: 44.79,
              background: '#FFFFFF', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#fee'}
            onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
          >
            <Heart size={16} color={isWishlisted ? '#E74040' : '#BDBDBD'} fill={isWishlisted ? '#E74040' : 'none'} />
          </button>
          {/* Add to cart */}
          <button
            onClick={e => { e.stopPropagation(); dispatch({ type: 'ADD_TO_CART', payload: product }); }}
            style={{
              width: 40, height: 40, borderRadius: 44.79,
              background: '#FFFFFF', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#eef7ff'}
            onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
          >
            <ShoppingCart size={16} color="#252B42" />
          </button>
          {/* Quick view */}
          <button
            onClick={e => { e.stopPropagation(); history.push(`/product/${product.id}`); }}
            style={{
              width: 40, height: 40, borderRadius: 44.79,
              background: '#FFFFFF', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
            onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
          >
            <Eye size={16} color="#000000" />
          </button>
        </div>
      </div>

      {/* Info frame — width 292px, padding 25px 25px 35px, gap 10px */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
        padding: '25px 25px 35px', gap: 10,
        width: 292, height: 404,
        boxSizing: 'border-box', flexShrink: 0,
        overflow: 'hidden',
      }}>

        {/* Top row: category + rating badge */}
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: 242, height: 26 }}>
          {/* Category — 14px/700/#23A6F0 */}
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#23A6F0' }}>
            {product.department}
          </span>
          {/* Rating badge — bg #252B42, radius 20px, star #FFCE31, text 12px/#FFFFFF */}
          <div style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            padding: 5, gap: 5, background: '#252B42', borderRadius: 20,
            width: 50, height: 26,
          }}>
            <Star size={16} color="#FFCE31" fill="#FFCE31" />
            <span style={{ fontFamily: 'Montserrat', fontWeight: 400, fontSize: 12, lineHeight: '16px', letterSpacing: '0.2px', color: '#FFFFFF' }}>
              {product.rating}
            </span>
          </div>
        </div>

        {/* Title h5 — 16px/700/#252B42/ls 0.1px */}
        <h5 style={{
          fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16,
          lineHeight: '24px', letterSpacing: '0.1px', color: '#252B42',
          margin: 0, width: 131, height: 24,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>
          {product.name}
        </h5>

        {/* Description — 14px/400/#737373, width 242, height 60 */}
        <p style={{
          fontFamily: 'Montserrat', fontWeight: 400, fontSize: 14,
          lineHeight: '20px', letterSpacing: '0.2px', color: '#737373',
          margin: 0, width: 242, height: 60,
          overflow: 'hidden',
        }}>
          {product.description}
        </p>

        {/* Sales row — gap 10px, icon + h6 14px/700/#737373 */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, width: 83, height: 24 }}>
          <Tag size={16} color="#737373" />
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#737373' }}>
            {product.sales}
          </span>
        </div>

        {/* Prices — pad 5px 3px, gap 5px, width 108 */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-start', padding: '5px 3px', gap: 5, width: 108, height: 34 }}>
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16, lineHeight: '24px', letterSpacing: '0.1px', color: '#BDBDBD', textDecoration: 'line-through' }}>
            ${product.oldPrice.toFixed(2)}
          </span>
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16, lineHeight: '24px', letterSpacing: '0.1px', color: '#23856D' }}>
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Color dots — 4×16px circles, gap 6.08px */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6.08, width: 82.23, height: 16 }}>
          {['#23A6F0', '#23856D', '#E77C40', '#252B42'].map(color => (
            <div key={color} style={{ width: 16, height: 16, borderRadius: '50%', background: color, flexShrink: 0 }} />
          ))}
        </div>

        {/* Bottom meta row — padding 15px 0, 3 icon+text pairs */}
        <div style={{
  display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  padding: '15px 0', gap: 10, width: 242, height: 46,
}}>
  {product.meta.map(({ label }, i) => {
    const icons = [
      <Calendar size={16} color="#23A6F0" />,
      <BarChart2 size={16} color="#E77C40" />,
      <TrendingUp size={16} color="#23856D" />,
    ];
    return (
      <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        {icons[i]}
        <span style={{ fontFamily: 'Montserrat', fontWeight: 400, fontSize: 12, lineHeight: '16px', letterSpacing: '0.2px', color: '#737373' }}>
          {label}
        </span>
      </div>
    );
  })}
</div>

        {/* CTA button — border 1px #23A6F0, radius 37px, 141×44px, 14px/700/#23A6F0 */}
        <button
          onClick={e => { e.stopPropagation(); history.push(`/product/${product.id}`); }}
          style={{
            boxSizing: 'border-box',
            display: 'flex', flexDirection: 'row', alignItems: 'center',
            padding: '10px 20px', gap: 10,
            width: 141.14, height: 44,
            border: '1px solid #23A6F0', borderRadius: 37,
            background: 'transparent', cursor: 'pointer',
            transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#23A6F0'; e.currentTarget.querySelector('span').style.color = '#fff'; e.currentTarget.querySelector('svg').style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.querySelector('span').style.color = '#23A6F0'; e.currentTarget.querySelector('svg').style.color = '#23A6F0'; }}
        >
          <span style={{ fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14, lineHeight: '24px', letterSpacing: '0.2px', color: '#23A6F0', transition: 'color 0.2s' }}>
            Learn More
          </span>
          <ArrowRight size={9.14} color="#23A6F0" style={{ transition: 'color 0.2s' }} />
        </button>
      </div>
    </div>
  );
}

function FeaturedPosts() {
  return (
    // Section: height 744px, bg #FFFFFF
    <section style={{ width: '100%', background: '#FFFFFF', flexShrink: 0 }}>
      {/* Container: width 1050px, padding 80px 0, gap 96px */}
      <div style={{
        maxWidth: 1050, margin: '0 auto',
        padding: '80px 0',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 96,
      }}>

        {/* Header — width 309px, gap 10px */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, width: 309 }}>
          {/* Eyebrow h6 — 14px/700/#23A6F0/ls 0.2px */}
          <h6 style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
            lineHeight: '24px', letterSpacing: '0.2px', color: '#23A6F0',
            textAlign: 'center', margin: 0, width: 114,
          }}>
            Practice Advice
          </h6>
          {/* Title h2 — 40px/700/#252B42/lh 50px/ls 0.2px */}
          <h2 style={{
            fontFamily: 'Montserrat', fontWeight: 700, fontSize: 40,
            lineHeight: '50px', letterSpacing: '0.2px', color: '#252B42',
            textAlign: 'center', margin: 0, width: 309,
          }}>
            Featured Posts
          </h2>
        </div>

        {/* Cards row — gap 30px, height 404px */}
        <div style={{
          display: 'flex', flexDirection: 'row', alignItems: 'center',
          gap: 30, width: 1050, height: 404,
          flexWrap: 'wrap', justifyContent: 'center',
        }}>
          {featuredPosts.map(p => (
            <HorizontalProductCard key={p.id} product={p} />
          ))}
        </div>

      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="w-full">
      <Hero />
      <BrandLogos />
      <FeaturedBanners />
      <Bestsellers />
      <AboutSplit />
      <Services />
      <FeaturedPosts />
    </div>
  );
}
