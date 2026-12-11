import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusSquare,
  Package,
  ClipboardList,
  Users,
  Store,
  LogOut,
  ShieldCheck,
  Database,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';
import api from '../services/api';

export default function AdminLayout() {
  const { user, logout } = useAuth();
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
        if (res.data?.database) {
          setDbStatus({
            connected: res.data.database.status === 'Connected',
            name: res.data.database.name || 'student_mart',
          });
        }
      } catch {
        setDbStatus({ connected: false, name: 'offline' });
      }
    };
    checkDb();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-layout-root admin-portal-root">
      {/* Mobile Admin Bar */}
      <header className="mobile-header">
        <BrandLogo theme="light" size="sm" subtitle="Admin" />
        <button
          className="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle admin menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {isOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsOpen(false)} />
      )}

      {/* Dedicated Admin Sidebar (Nayi Disha #232D4B Navy + Lavender) */}
      <aside className={`app-sidebar admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand-box">
          <BrandLogo theme="dark" size="md" subtitle="Admin" />
          <p className="brand-tagline">Store Operations &amp; Inventory</p>

          <div
            className={`db-status-pill ${
              dbStatus.connected ? 'status-online' : 'status-offline'
            }`}
          >
            <span className="status-dot" />
            <Database size={12} />
            <span>
              {dbStatus.connected ? `MongoDB: ${dbStatus.name}` : 'DB Connecting...'}
            </span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group-label">Admin Operations</div>

          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `nav-item ${isActive ? 'admin-nav-active' : ''}`
            }
          >
            <LayoutDashboard size={18} />
            <span>Store Overview</span>
          </NavLink>

          <NavLink
            to="/admin/add-product"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'admin-nav-active' : ''}`
            }
          >
            <PlusSquare size={18} />
            <span>Add New Product</span>
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'admin-nav-active' : ''}`
            }
          >
            <Package size={18} />
            <span>Inventory &amp; Products</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'admin-nav-active' : ''}`
            }
          >
            <ClipboardList size={18} />
            <span>Campus Orders</span>
          </NavLink>

          <NavLink
            to="/admin/students"
            className={({ isActive }) =>
              `nav-item ${isActive ? 'admin-nav-active' : ''}`
            }
          >
            <Users size={18} />
            <span>Registered Accounts</span>
          </NavLink>

          <div className="nav-group-label" style={{ marginTop: '1.15rem' }}>
            Storefront Access
          </div>

          <NavLink to="/store" className="nav-item">
            <Store size={18} />
            <span>View Student Store</span>
          </NavLink>

          <NavLink to="/" className="nav-item">
            <ShieldCheck size={18} />
            <span>Switch Portal</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user-card">
            <div className="user-avatar-circle admin-avatar-circle">A</div>
            <div className="user-info-text">
              <span className="user-name">{user?.name || 'Store Admin'}</span>
              <span className="user-sub">Role: Administrator</span>
            </div>
            <button
              onClick={handleLogout}
              className="btn-sidebar-logout"
              title="Sign Out of Admin"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-viewport-wrapper">
        <div className="nd-rainbow-ribbon">
          <div className="nd-r-coral" />
          <div className="nd-r-marigold" />
          <div className="nd-r-teal" />
          <div className="nd-r-sky" />
        </div>

        <div className="campus-ticker-bar admin-top-bar">
          <div className="ticker-content">
            <span className="ticker-tag admin-tag">Admin Console</span>
            <span className="ticker-text">
              Changes made here update MongoDB <code>student_mart</code> directly and reflect live in the Student Storefront.
            </span>
          </div>
        </div>

        <main className="content-container">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
