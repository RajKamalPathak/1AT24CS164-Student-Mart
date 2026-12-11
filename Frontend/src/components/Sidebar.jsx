import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  ShoppingCart,
  PackageCheck,
  UserCheck,
  CreditCard,
  LogOut,
  LogIn,
  Menu,
  X,
  Sparkles,
  Database,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import BrandLogo from './BrandLogo';
import api from '../services/api';

export default function Sidebar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [dbStatus, setDbStatus] = useState({ connected: false, name: 'student_mart' });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const checkDb = async () => {
      try {
        const res = await api.get('/health');
        if (res.data && res.data.database) {
          setDbStatus({
            connected: res.data.database.status === 'Connected',
            name: res.data.database.name || 'student_mart',
          });
        }
      } catch {
        setDbStatus({ connected: false, name: 'connecting...' });
      }
    };
    checkDb();
    const interval = setInterval(checkDb, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="mobile-header">
        <BrandLogo theme="light" size="sm" />
        <div className="mobile-actions">
          <NavLink to="/cart" className="mobile-cart-btn" aria-label="Cart">
            <ShoppingCart size={20} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </NavLink>
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsOpen(false)} />
      )}

      {/* Persistent Warm Ivory Sidebar (No Navbar) */}
      <aside className={`app-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand-box">
          <BrandLogo theme="light" size="md" />
          <p className="brand-tagline">Campus Stationery &amp; Lab Essentials</p>

          <div
            className={`db-status-pill ${
              dbStatus.connected ? 'status-online' : 'status-offline'
            }`}
            title="Live MongoDB verification status"
          >
            <span className="status-dot" />
            <Database size={12} />
            <span>
              {dbStatus.connected
                ? `MongoDB: ${dbStatus.name}`
                : 'Connecting to MongoDB...'}
            </span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group-label">Store Navigation</div>

          <NavLink
            to="/store"
            end
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <Home size={18} className="nav-icon" />
            <span className="nav-label">Home</span>
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <ShoppingBag size={18} className="nav-icon" />
            <span className="nav-label">Stationery &amp; Products</span>
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <div className="nav-cart-wrapper">
              <ShoppingCart size={18} className="nav-icon" />
              {totalItems > 0 && <span className="cart-badge-pill">{totalItems}</span>}
            </div>
            <span className="nav-label">My Cart</span>
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'nav-item-active' : ''}`
            }
          >
            <PackageCheck size={18} className="nav-icon" />
            <span className="nav-label">My Orders</span>
          </NavLink>

          <div className="nav-group-label" style={{ marginTop: '1.15rem' }}>
            Student Dashboard
          </div>

          <NavLink
            to="/account"
            end
            className={({ isActive }) =>
              `nav-item ${
                isActive && !location.search.includes('tab=cards')
                  ? 'nav-item-active'
                  : ''
              }`
            }
          >
            <UserCheck size={18} className="nav-icon" />
            <span className="nav-label">Account &amp; Profile</span>
          </NavLink>

          <NavLink
            to="/account?tab=cards"
            className={({ isActive }) =>
              `nav-item ${
                isActive && location.search.includes('tab=cards')
                  ? 'nav-item-active'
                  : ''
              }`
            }
          >
            <CreditCard size={18} className="nav-icon" />
            <span className="nav-label">Credit &amp; Debit Cards</span>
          </NavLink>
        </nav>

        <div className="sidebar-campus-perks">
          <div className="perk-title">
            <Sparkles size={13} />
            <span>Campus Express</span>
          </div>
          <p className="perk-desc">
            Direct delivery to Hostel Rooms, Departments &amp; Campus Library.
          </p>
          <div className="perk-chip">
            <Building2 size={11} />
            <span>Free drop on ₹299+</span>
          </div>
        </div>

        <div className="sidebar-footer">
          {isAuthenticated ? (
            <div className="sidebar-user-card">
              <div className="user-avatar-circle">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
              </div>
              <div className="user-info-text">
                <span className="user-name">{user?.name}</span>
                <span className="user-sub">
                  {user?.studentId || user?.email || 'Student Account'}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="btn-sidebar-logout"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="sidebar-guest-box">
              <p className="guest-prompt">Sign in to save cards &amp; order</p>
              <div className="guest-btn-row">
                <NavLink to="/login" className="btn-guest-login">
                  <LogIn size={14} />
                  <span>Login</span>
                </NavLink>
                <NavLink to="/register" className="btn-guest-register">
                  Join
                </NavLink>
              </div>
            </div>
          )}

          <NavLink to="/" className="sidebar-admin-portal-link">
            <ShieldCheck size={14} />
            <span>Switch Portal (Student / Admin)</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}
