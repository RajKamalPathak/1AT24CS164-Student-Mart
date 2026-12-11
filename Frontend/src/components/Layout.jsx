import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BrandLogo from './BrandLogo';

export default function Layout() {
  return (
    <div className="app-layout-root">
      <Sidebar />
      <div className="main-viewport-wrapper">
        {/* Signature 4-colour hairline ribbon */}
        <div className="nd-rainbow-ribbon">
          <div className="nd-r-coral" />
          <div className="nd-r-marigold" />
          <div className="nd-r-teal" />
          <div className="nd-r-sky" />
        </div>

        {/* Top Campus Announcement Strip */}
        <div className="campus-ticker-bar">
          <div className="ticker-content">
            <span className="ticker-tag">Campus Notice</span>
            <span className="ticker-text">
              Semester stationery kits, scientific calculators &amp; pure cotton lab aprons ready for dispatch.
            </span>
            <span className="ticker-highlight">Free hostel delivery on orders ₹299+</span>
          </div>
        </div>

        {/* Content Area */}
        <main className="content-container">
          <Outlet />
        </main>

        {/* Editorial Warm Footer */}
        <footer className="student-mart-footer">
          <div className="footer-content">
            <div className="footer-left">
              <BrandLogo theme="light" size="sm" />
              <span>© {new Date().getFullYear()} Student Mart</span>
            </div>
            <div className="footer-right">
              <span>Database: <code>MongoDB (student_mart)</code></span>
              <span className="footer-divider">·</span>
              <span>Express API: <code>/api</code></span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
