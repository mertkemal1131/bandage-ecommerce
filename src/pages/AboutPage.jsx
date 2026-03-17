import { Link } from 'react-router-dom';
import { Target, BarChart2, TrendingUp } from 'lucide-react';

const F = { fontFamily: 'Montserrat, sans-serif' };

export default function AboutPage() {
  const stats = [{ n: '15K', l: 'Happy Customers' }, { n: '150K', l: 'Monthly Visitors' }, { n: '15', l: 'Countries Worldwide' }, { n: '100+', l: 'Top Partners' }];
  const team = [
    { name: 'Username', role: 'Profession', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
    { name: 'Username', role: 'Profession', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
    { name: 'Username', role: 'Profession', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face' },
  ];

  return (
    <div style={{ ...F, background: '#fff' }}>
      {/* Breadcrumb */}
      <div style={{ background: '#FAFAFA', padding: '40px 0', textAlign: 'center', borderBottom: '1px solid #E8E8E8' }}>
        <h1 style={{ fontWeight: 700, fontSize: 24, color: '#252B42', marginBottom: 8 }}>About Us</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#252B42', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#BDBDBD' }}>›</span>
          <span>About</span>
        </div>
      </div>

      {/* Hero split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', maxWidth: 1050, margin: '0 auto', padding: '80px 24px', gap: 60, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <h2 style={{ fontWeight: 700, fontSize: 40, lineHeight: '50px', color: '#252B42', letterSpacing: '0.2px' }}>
            About Us
          </h2>
          <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '24px' }}>
            We know how large objects will act, but things on a small scale just do not act that way. Scientific
            rigor brings us to design products that work for you. Our mission is to bring world-class quality
            fashion to everyone, everywhere.
          </p>
          <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '24px' }}>
            Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian
            mechanics and electromagnetism led to the development of our brand philosophy.
          </p>
          <Link to="/shop" style={{ display: 'inline-block', background: '#23A6F0', color: '#fff', padding: '14px 40px', borderRadius: 5, fontWeight: 700, fontSize: 14, textDecoration: 'none', width: 'fit-content' }}>
            Shop Now
          </Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, height: 380 }}>
          {['https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=400&fit=crop',
            'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=400&fit=crop'].map((src, i) => (
            <img key={i} src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ))}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: '#FAFAFA', padding: '60px 0' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontWeight: 400, fontSize: 20, color: '#737373', marginBottom: 8 }}>Fun Facts About Us</p>
            <h2 style={{ fontWeight: 700, fontSize: 40, color: '#252B42', lineHeight: '50px' }}>Why choose us</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {stats.map(({ n, l }) => (
              <div key={l} style={{ background: '#fff', borderRadius: 5, padding: '40px 24px', textAlign: 'center', border: '1px solid #E8E8E8' }}>
                <h3 style={{ fontWeight: 700, fontSize: 40, color: '#252B42', marginBottom: 8 }}>{n}</h3>
                <p style={{ fontWeight: 700, fontSize: 16, color: '#737373' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontWeight: 400, fontSize: 20, color: '#737373', marginBottom: 8 }}>Meet Our Team</p>
            <h2 style={{ fontWeight: 700, fontSize: 40, color: '#252B42', lineHeight: '50px' }}>Meet our great team</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
            {team.map(({ name, role, img }) => (
              <div key={name + role} style={{ textAlign: 'center' }}>
                <img src={img} alt={name} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 5, marginBottom: 16 }} />
                <h4 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', marginBottom: 4 }}>{name}</h4>
                <p style={{ fontWeight: 700, fontSize: 14, color: '#737373' }}>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services */}
      <div style={{ background: '#FAFAFA', padding: '80px 0' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontWeight: 400, fontSize: 20, color: '#737373', marginBottom: 8 }}>Featured Products</p>
            <h2 style={{ fontWeight: 700, fontSize: 40, color: '#252B42' }}>THE BEST SERVICES</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {[
              { Icon: Target, bg: '#EBF8FF', c: '#23A6F0', title: 'Easy Wins', desc: 'Get your best looking smile now!' },
              { Icon: BarChart2, bg: '#EAFAF3', c: '#2DC071', title: 'Concrete', desc: 'Assurance that blocks are in the right place.' },
              { Icon: TrendingUp, bg: '#FFF4EE', c: '#E77C40', title: 'Hack Growth', desc: 'Problems trying to resolve the conflict.' },
            ].map(({ Icon, bg, c, title, desc }) => (
              <div key={title} style={{ background: '#fff', padding: '40px 24px', textAlign: 'center', borderRadius: 5, border: '1px solid #E8E8E8' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <Icon size={22} color={c} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', marginBottom: 8 }}>{title}</h3>
                <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '20px' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
