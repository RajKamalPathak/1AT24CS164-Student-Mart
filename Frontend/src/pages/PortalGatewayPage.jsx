import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  CreditCard,
  Truck,
  PlusSquare,
  ClipboardList,
  Users,
  ArrowRight,
  Database,
  LogIn,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';
import api from '../services/api';

export default function PortalGatewayPage() {
  const { user, isAuthenticated } = useAuth();
  const [dbStatus, setDbStatus] = useState({ connected: false, name: 'student_mart' });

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
        setDbStatus({ connected: false, name: 'connecting...' });
      }
    };
    checkDb();
  }, []);

  const isAdminLoggedIn = isAuthenticated && user?.role === 'admin';
  const isStudentLoggedIn = isAuthenticated && user?.role === 'student';

  return (
    <div className="portal-gateway-wrapper">
      {/* Joyful 4-colour top ribbon */}
      <div className="nd-rainbow-ribbon thick">
        <div className="nd-r-coral" />
        <div className="nd-r-marigold" />
        <div className="nd-r-teal" />
        <div className="nd-r-sky" />
      </div>

      {/* Warm Deep-Teal Navy Hero with Clean Geometric Accents */}
      <section className="nd-gateway-hero">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 420"
          className="nd-gateway-hero-svg"
          fill="none"
        >
          <circle cx="230" cy="210" r="145" fill="#24425E" />
          <path d="M125 275 A105 105 0 0 1 335 275 Z" fill="#E86343" />
          <circle cx="295" cy="120" r="44" fill="#E89B1E" />
          <circle cx="145" cy="145" r="24" fill="#1B998B" />
        </svg>

        <header className="nd-gateway-topbar">
          <BrandLogo theme="dark" size="md" />
          <div
            className={`db-status-pill ${
              dbStatus.connected ? 'status-online' : 'status-offline'
            }`}
            style={{ marginTop: 0 }}
          >
            <span className="status-dot" />
            <Database size={12} />
            <span>
              {dbStatus.connected
                ? `MongoDB: ${dbStatus.name}`
                : 'Connecting to MongoDB...'}
            </span>
          </div>
        </header>

        <div className="nd-gateway-hero-body">
          <h1 className="gateway-title">
            Warm, thoughtful campus supplies built around every semester.
          </h1>
          <p className="gateway-subtitle">
            Student Mart brings campus learners and store administrators together with
            authentic stationery, scientific calculators, lab gear, and direct hostel room delivery.
          </p>
        </div>
      </section>

      {/* Warm Cream Section with Pastel Notched Portal Cards */}
      <main className="portal-gateway-container">
        <div className="nd-gateway-section-head">
          <h2>Select a Portal</h2>
          <p>Choose your profile to sign in or browse the campus store.</p>
        </div>

        <div className="portal-cards-grid">
          {/* Card 1: Student Storefront (Coral Pastel Notched Card) */}
          <div className="portal-choice-card pt-notch-card nd-pastel-coral portal-student-card">
            <div>
              <div className="portal-card-top">
                <span className="portal-role-tag">
                  <span
                    className="portal-role-dot"
                    style={{ backgroundColor: '#E86343' }}
                  />
                  <span>Students &amp; Hostel Residents</span>
                </span>
              </div>

              <h3 className="portal-card-heading">Student Mart Storefront</h3>
              <p className="portal-card-desc">
                Browse category-sorted stationery, Casio calculators, and pure cotton lab
                gear with quick hostel room delivery.
              </p>

              <ul className="portal-features-list">
                <li>
                  <ShoppingBag size={15} />
                  <span>Shop academic stationery organized by category</span>
                </li>
                <li>
                  <Truck size={15} />
                  <span>Direct campus hostel &amp; department delivery</span>
                </li>
                <li>
                  <CreditCard size={15} />
                  <span>Save cards, manage profile &amp; track orders</span>
                </li>
              </ul>

              {isStudentLoggedIn && (
                <div className="portal-session-note">
                  <CheckCircle2 size={15} />
                  <span>Signed in as {user.name}</span>
                </div>
              )}
            </div>

            <div className="portal-card-actions">
              <Link to="/store" className="btn-portal-student">
                <span>Enter Student Store</span>
                <ArrowRight size={16} />
              </Link>
              {!isStudentLoggedIn && (
                <Link to="/login" className="btn-portal-outline">
                  <LogIn size={15} />
                  <span>Student Login</span>
                </Link>
              )}
            </div>
          </div>

          {/* Card 2: Admin Operations Portal (Lavender Pastel Notched Card) */}
          <div className="portal-choice-card pt-notch-card nd-pastel-lavender portal-admin-card">
            <div>
              <div className="portal-card-top">
                <span className="portal-role-tag">
                  <span
                    className="portal-role-dot"
                    style={{ backgroundColor: '#7A5AF8' }}
                  />
                  <span>Store Operations &amp; Staff</span>
                </span>
              </div>

              <h3 className="portal-card-heading">Admin Operations Portal</h3>
              <p className="portal-card-desc">
                Publish new stationery products, manage pricing &amp; stock levels, fulfill
                orders, and administer student accounts.
              </p>

              <ul className="portal-features-list">
                <li>
                  <PlusSquare size={15} />
                  <span>Add new products &amp; edit MongoDB inventory</span>
                </li>
                <li>
                  <ClipboardList size={15} />
                  <span>Update campus order fulfillment &amp; delivery status</span>
                </li>
                <li>
                  <Users size={15} />
                  <span>Monitor store revenue &amp; manage student accounts</span>
                </li>
              </ul>

              {isAdminLoggedIn && (
                <div className="portal-session-note admin-session-note">
                  <CheckCircle2 size={15} />
                  <span>Admin session active ({user.email})</span>
                </div>
              )}
            </div>

            <div className="portal-card-actions">
              <Link
                to={isAdminLoggedIn ? '/admin' : '/admin/login'}
                className="btn-portal-admin"
              >
                <span>{isAdminLoggedIn ? 'Open Admin Console' : 'Enter Admin Portal'}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Warm Multi-Accent Footer */}
      <footer className="gateway-footer">
        <div className="gateway-footer-inner">
          <BrandLogo theme="light" size="sm" />
          <span>
            © {new Date().getFullYear()} Student Mart · Full-Stack MERN Campus Commerce
          </span>
        </div>
      </footer>
    </div>
  );
}
