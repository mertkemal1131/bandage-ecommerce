import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Mail, Lock, User, ChevronRight } from 'lucide-react';

const F = { fontFamily: 'Montserrat, sans-serif' };
const inp = (extra = {}) => ({
  width: '100%', border: '1px solid #E8E8E8', borderRadius: 5,
  padding: '12px 14px 12px 40px', fontSize: 14, ...F,
  outline: 'none', color: '#252B42', background: '#fff',
  boxSizing: 'border-box', transition: 'border-color 0.15s',
  ...extra,
});

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', ...F }}>
      <div style={{ background: '#fff', borderBottom: '1px solid #E8E8E8', padding: '16px 0' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: '#737373' }}>
          <Link to="/" style={{ color: '#737373', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#252B42' }}>{mode === 'login' ? 'Login' : 'Register'}</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 24px' }}>
        <div style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 8, border: '1px solid #E8E8E8', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
          {/* Tabs */}
          <div style={{ display: 'flex' }}>
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, padding: '16px', border: 'none', cursor: 'pointer',
                fontFamily: 'Montserrat', fontWeight: 700, fontSize: 14,
                background: mode === m ? '#23A6F0' : '#fff',
                color: mode === m ? '#fff' : '#737373',
                textTransform: 'capitalize', transition: 'all 0.15s',
              }}>
                {m === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>
          <div style={{ padding: 32 }}>
            {mode === 'login' ? <LoginForm onSwitch={() => setMode('register')} /> : <RegisterForm onSwitch={() => setMode('login')} />}
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldInput({ label, icon: Icon, type = 'text', value, onChange, placeholder, extra }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}>
          <Icon size={14} color="#BDBDBD" />
        </span>
        <input type={type} value={value} onChange={onChange} placeholder={placeholder}
          style={inp(extra)}
          onFocus={e => e.target.style.borderColor = '#23A6F0'}
          onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
      </div>
    </div>
  );
}

function LoginForm({ onSwitch }) {
  const dispatch = useDispatch();
  const history = useHistory();
  const { loading, error } = useSelector(s => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill all fields'); return; }
    dispatch({ type: 'AUTH_LOADING' });
    setTimeout(() => {
      if (form.email === 'test@bandage.com' && form.password === 'password') {
        dispatch({ type: 'AUTH_SUCCESS', payload: { name: 'Test User', email: form.email } });
        toast.success('Welcome back!'); history.push('/');
      } else {
        dispatch({ type: 'AUTH_FAIL', payload: 'Invalid email or password' });
        toast.error('Invalid email or password');
      }
    }, 900);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2 style={{ fontWeight: 700, fontSize: 22, color: '#252B42', marginBottom: 6 }}>Welcome Back</h2>
        <p style={{ fontSize: 14, color: '#737373' }}>Login to your Bandage account</p>
      </div>
      <FieldInput label="Email" icon={Mail} type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#252B42', marginBottom: 6 }}>Password</label>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}><Lock size={14} color="#BDBDBD" /></span>
          <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            placeholder="••••••••" style={inp()}
            onFocus={e => e.target.style.borderColor = '#23A6F0'} onBlur={e => e.target.style.borderColor = '#E8E8E8'} />
          <button type="button" onClick={() => setShowPw(v => !v)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
            {showPw ? <EyeOff size={14} color="#BDBDBD" /> : <Eye size={14} color="#BDBDBD" />}
          </button>
        </div>
      </div>
      {error && <p style={{ fontSize: 13, color: '#E2462C', fontWeight: 600, background: '#fff5f5', padding: '10px 14px', borderRadius: 5, marginBottom: 14 }}>{error}</p>}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, fontSize: 13 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: '#737373', fontWeight: 600 }}>
          <input type="checkbox" style={{ accentColor: '#23A6F0' }} /> Remember me
        </label>
        <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#23A6F0', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13 }}>
          Forgot password?
        </button>
      </div>
      <button type="submit" disabled={loading} style={{
        width: '100%', background: loading ? '#9dd4f7' : '#23A6F0', color: '#fff',
        border: 'none', borderRadius: 5, padding: '14px', fontFamily: 'Montserrat',
        fontWeight: 700, fontSize: 14, cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 16,
      }}>
        {loading ? 'Signing in...' : 'Login'}
      </button>
      <p style={{ textAlign: 'center', fontSize: 13, color: '#737373', marginBottom: 8 }}>
        Don't have an account?{' '}
        <button type="button" onClick={onSwitch} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#23A6F0', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13 }}>
          Create one
        </button>
      </p>
      <p style={{ textAlign: 'center', fontSize: 11, color: '#BDBDBD' }}>Demo: test@bandage.com / password</p>
    </form>
  );
}

function RegisterForm({ onSwitch }) {
  const dispatch = useDispatch();
  const history = useHistory();
  const { loading } = useSelector(s => s.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Please fill all fields'); return; }
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    dispatch({ type: 'AUTH_LOADING' });
    setTimeout(() => {
      dispatch({ type: 'AUTH_SUCCESS', payload: { name: form.name, email: form.email } });
      toast.success('Account created! Welcome to Bandage 🎉'); history.push('/');
    }, 900);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2 style={{ fontWeight: 700, fontSize: 22, color: '#252B42', marginBottom: 6 }}>Create Account</h2>
        <p style={{ fontSize: 14, color: '#737373' }}>Join Bandage today</p>
      </div>
      <FieldInput label="Full Name" icon={User} placeholder="John Doe" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
      <FieldInput label="Email" icon={Mail} type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
      <FieldInput label="Password" icon={Lock} type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
      <FieldInput label="Confirm Password" icon={Lock} type="password" placeholder="Repeat password" value={form.confirm} onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))} />
      <button type="submit" disabled={loading} style={{
        width: '100%', background: loading ? '#9dd4f7' : '#23A6F0', color: '#fff',
        border: 'none', borderRadius: 5, padding: '14px', fontFamily: 'Montserrat',
        fontWeight: 700, fontSize: 14, cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 16,
      }}>
        {loading ? 'Creating account...' : 'Create Account'}
      </button>
      <p style={{ textAlign: 'center', fontSize: 13, color: '#737373' }}>
        Already have an account?{' '}
        <button type="button" onClick={onSwitch} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#23A6F0', fontFamily: 'Montserrat', fontWeight: 700, fontSize: 13 }}>
          Sign in
        </button>
      </p>
    </form>
  );
}
