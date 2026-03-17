import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Phone, Mail, MapPin } from 'lucide-react';

const F = { fontFamily: 'Montserrat, sans-serif' };
const inp = { border: '1px solid #E8E8E8', borderRadius: 5, padding: '14px 16px', fontSize: 14, ...F, outline: 'none', color: '#252B42', background: '#fff', width: '100%', boxSizing: 'border-box' };

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error('Please fill required fields'); return; }
    toast.success('Message sent! We\'ll get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div style={{ ...F, background: '#fff' }}>
      {/* Breadcrumb */}
      <div style={{ background: '#FAFAFA', padding: '40px 0', textAlign: 'center', borderBottom: '1px solid #E8E8E8' }}>
        <h1 style={{ fontWeight: 700, fontSize: 24, color: '#252B42', marginBottom: 8 }}>Contact Us</h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#252B42', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#BDBDBD' }}>›</span>
          <span>Contact</span>
        </div>
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '64px 24px 40px', maxWidth: 600, margin: '0 auto' }}>
        <h2 style={{ fontWeight: 700, fontSize: 40, color: '#252B42', lineHeight: '50px', marginBottom: 16 }}>Get in touch today!</h2>
        <p style={{ fontWeight: 400, fontSize: 14, color: '#737373', lineHeight: '24px' }}>
          We know how large objects will act, but things on a small scale just do not act that way.
          Problems trying to resolve the conflict between the two major realms.
        </p>
      </div>

      {/* Contact info */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 1050, margin: '0 auto', padding: '0 24px 64px' }}>
        {[
          { Icon: Phone, title: 'Phone', lines: ['+1 800 555 0118', '+1 800 555 0199'], color: '#23A6F0' },
          { Icon: Mail, title: 'Email', lines: ['hello@bandage.com', 'support@bandage.com'], color: '#23A6F0' },
          { Icon: MapPin, title: 'Address', lines: ['1234 Fashion Ave', 'New York, NY 10001'], color: '#23A6F0' },
        ].map(({ Icon, title, lines, color }) => (
          <div key={title} style={{ textAlign: 'center', padding: '40px 24px', border: '1px solid #E8E8E8', borderRadius: 5, background: '#FAFAFA' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(35,166,240,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Icon size={22} color={color} />
            </div>
            <h4 style={{ fontWeight: 700, fontSize: 16, color: '#252B42', marginBottom: 12 }}>{title}</h4>
            {lines.map(l => <p key={l} style={{ fontWeight: 400, fontSize: 14, color: '#737373', marginBottom: 4 }}>{l}</p>)}
          </div>
        ))}
      </div>

      {/* Form */}
      <div style={{ background: '#FAFAFA', padding: '64px 0' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontWeight: 700, fontSize: 40, color: '#252B42', marginBottom: 12 }}>Send us a message</h2>
            <p style={{ fontWeight: 400, fontSize: 14, color: '#737373' }}>Problems trying to resolve the conflict between the two major realms of Classical physics.</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>Name *</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" style={inp}
                  onFocus={e => e.target.style.borderColor = '#23A6F0'} onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>Email *</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" style={inp}
                  onFocus={e => e.target.style.borderColor = '#23A6F0'} onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>Subject</label>
              <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="How can we help?" style={inp}
                onFocus={e => e.target.style.borderColor = '#23A6F0'} onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>Message *</label>
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Tell us about your inquiry..." rows={6}
                style={{ ...inp, resize: 'vertical', lineHeight: '1.6' }}
                onFocus={e => e.target.style.borderColor = '#23A6F0'} onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <button type="submit" style={{ background: '#23A6F0', color: '#fff', border: 'none', borderRadius: 5, padding: '16px 60px', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
