import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Mail,
  Lock,
  LogIn,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Database,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import BrandLogo from '../components/BrandLogo';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please enter both email and password', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      if (redirect === 'checkout') {
        navigate('/checkout');
      } else if (redirect === 'account') {
        navigate('/account');
      } else if (redirect === 'orders') {
        navigate('/orders');
      } else {
        navigate('/store');
      }
    } catch {
      // error handled in auth context
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAccount = () => {
    setEmail('student@campus.edu');
    setPassword('password123');
    addToast('Demo credentials pre-filled!', 'info');
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <div className="auth-brand-head">
          <div className="auth-role-pill">
            <span className="pill-dot" />
            <span>Student Portal</span>
          </div>
          <h2>Sign In to Student Mart</h2>
          <p>Access your saved cards, hostel delivery profile, and campus orders.</p>
        </div>

        <div
          className="demo-credentials-banner"
          onClick={fillDemoAccount}
          role="button"
          tabIndex={0}
        >
          <div className="demo-banner-content">
            <div className="demo-banner-title">
              <Sparkles size={14} />
              <strong>Quick Demo Student Login</strong>
            </div>
            <p>
              <code>student@campus.edu</code> · Password: <code>password123</code>
            </p>
          </div>
          <span className="btn-demo-click">Auto-fill</span>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>
              <Mail size={13} />
              <span>Student Email</span>
            </label>
            <input
              type="email"
              required
              placeholder="rahul@campus.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={13} />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-auth-submit" disabled={submitting}>
            <LogIn size={16} />
            <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>

        <div className="auth-footer-prompt">
          <span>New student on campus? </span>
          <Link
            to={`/register${redirect ? `?redirect=${redirect}` : ''}`}
            className="auth-link"
          >
            Create an Account <ArrowRight size={14} />
          </Link>
          <div style={{ marginTop: '0.75rem' }}>
            <Link to="/" className="auth-link" style={{ fontSize: '0.78rem', color: '#536373' }}>
              <ArrowLeft size={13} />
              <span>Back to Portal Selection</span>
            </Link>
          </div>
        </div>

        <div className="auth-db-tag">
          <Database size={12} />
          <span>Authenticated via MongoDB users collection</span>
        </div>
      </div>
    </div>
  );
}
