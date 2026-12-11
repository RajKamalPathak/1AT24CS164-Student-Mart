import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Star,
  CheckCircle2,
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/products');
        setFeaturedProducts(res.data.slice(0, 4));
      } catch (err) {
        console.error('Error fetching featured products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const categories = [
    {
      name: 'Notebooks & Paper',
      tag: 'Writing Paper',
      desc: 'Spiral registers, project files & A4 copier sheets.',
      pastelClass: 'nd-pastel-coral',
      dotColor: '#E86343',
      ctaColor: '#D64B2C',
    },
    {
      name: 'Writing & Pens',
      tag: 'Exam Gear',
      desc: 'Smooth gel pens, highlighters & archival fine liners.',
      pastelClass: 'nd-pastel-marigold',
      dotColor: '#E89B1E',
      ctaColor: '#C47D0E',
    },
    {
      name: 'Calculators & Tech',
      tag: 'Engineering Tech',
      desc: 'Casio ClassWiz calculators & dual USB OTG drives.',
      pastelClass: 'nd-pastel-sky',
      dotColor: '#2E86DE',
      ctaColor: '#226EC7',
    },
    {
      name: 'Lab & Engineering',
      tag: 'Lab Practicals',
      desc: '100% pure cotton lab coats & workshop essentials.',
      pastelClass: 'nd-pastel-teal',
      dotColor: '#1B998B',
      ctaColor: '#148275',
    },
    {
      name: 'Art & Drafting',
      tag: 'Technical Drawing',
      desc: 'Precision geometry boxes, scales & drafting sets.',
      pastelClass: 'nd-pastel-lavender',
      dotColor: '#7A5AF8',
      ctaColor: '#6948E8',
    },
    {
      name: 'Study & Dorm',
      tag: 'Hostel Living',
      desc: 'Eye-care study lamps, laptop stands & steel flasks.',
      pastelClass: 'nd-pastel-rose',
      dotColor: '#C03B78',
      ctaColor: '#C03B78',
    },
  ];

  return (
    <div className="home-page-container">
      {/* Nayi Disha Warm Deep-Navy Editorial Hero with Geometric SVG */}
      <section className="campus-hero-card">
        <svg
          aria-hidden="true"
          viewBox="0 0 320 240"
          className="nd-hero-svg"
          fill="none"
        >
          <circle cx="220" cy="140" r="88" fill="#2A4C69" />
          <path d="M120 240 A90 90 0 0 1 300 240 Z" fill="#1B998B" />
          <circle cx="260" cy="68" r="28" fill="#E89B1E" />
          <circle cx="135" cy="95" r="14" fill="#E86343" />
        </svg>

        <div className="hero-content">
          <div className="hero-badge-pill">
            <span className="hero-badge-dot" />
            <span>Official Campus Student Mart</span>
          </div>
          <h1 className="hero-heading">
            Thoughtful semester essentials, delivered straight to your dorm.
          </h1>
          <p className="hero-subtext">
            From Casio scientific calculators and Classmate spiral notebooks to pure cotton lab aprons
            and midnight study lamps — curated academic supplies at student-friendly prices.
          </p>
          <div className="hero-cta-group">
            <Link to="/products" className="btn-hero-primary">
              <ShoppingBag size={17} />
              <span>Browse Catalog by Category</span>
            </Link>
            <Link to="/account?tab=cards" className="btn-hero-secondary">
              <CreditCard size={17} />
              <span>Manage Student Cards</span>
            </Link>
          </div>
          <div className="hero-highlights">
            <div className="highlight-item">
              <CheckCircle2 size={15} className="highlight-check" />
              <span>Same-day Hostel Delivery</span>
            </div>
            <div className="highlight-item">
              <CheckCircle2 size={15} className="highlight-check" />
              <span>Exam-Approved Equipment</span>
            </div>
            <div className="highlight-item">
              <CheckCircle2 size={15} className="highlight-check" />
              <span>Live MongoDB Inventory</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pastel Notched Categories Grid */}
      <section className="section-block">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Shop by Academic Category</h2>
            <p className="section-subtitle">
              Organized modules tailored for lectures, lab practicals, exams, and dorm living.
            </p>
          </div>
          <Link to="/products" className="view-all-link">
            <span>View Full Catalog</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className={`category-card pt-notch-card ${cat.pastelClass}`}
            >
              <div>
                <div className="cat-pill-header">
                  <span
                    className="portal-role-dot"
                    style={{ backgroundColor: cat.dotColor }}
                  />
                  <span>{cat.tag}</span>
                </div>
                <h3 className="cat-title">{cat.name}</h3>
                <p className="cat-desc">{cat.desc}</p>
              </div>

              <div className="cat-card-footer" style={{ color: cat.ctaColor }}>
                <span>Explore Category</span>
                <ArrowRight size={15} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Semester Essentials */}
      <section className="section-block">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Featured Semester Bestsellers</h2>
            <p className="section-subtitle">
              Most requested academic supplies across campus departments.
            </p>
          </div>
          <Link to="/products" className="view-all-link">
            <span>See All Products</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {loading ? (
          <div className="loading-state-box">
            <div className="spinner" />
            <p>Loading student essentials from MongoDB...</p>
          </div>
        ) : (
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product._id} className="product-card">
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=80';
                    }}
                  />
                  {product.badge && (
                    <span className="product-badge-tag">{product.badge}</span>
                  )}
                  <span className="product-category-chip">{product.category}</span>
                </div>

                <div className="product-body">
                  <h3 className="product-title" title={product.name}>
                    {product.name}
                  </h3>
                  <p className="product-desc-snippet">{product.description}</p>

                  <div className="product-rating-row">
                    <div className="rating-pill">
                      <Star size={12} fill="#E89B1E" color="#E89B1E" />
                      <span>{product.rating}</span>
                    </div>
                    <span className="reviews-text">({product.numReviews})</span>
                    <span className="stock-pill">
                      {product.stock > 0 ? `${product.stock} in stock` : 'Sold out'}
                    </span>
                  </div>

                  <div className="product-footer-row">
                    <div className="price-stack">
                      <span className="current-price">₹{product.price}</span>
                      {product.originalPrice > product.price && (
                        <span className="original-price">₹{product.originalPrice}</span>
                      )}
                    </div>
                    <button
                      className="btn-add-cart"
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingBag size={14} />
                      <span>{product.stock > 0 ? 'Add' : 'Sold Out'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Campus Facilities Strip */}
      <section className="campus-perks-banner">
        <div className="perk-banner-item">
          <Truck className="perk-banner-icon" size={24} />
          <div>
            <h4>Hostel &amp; Campus Delivery</h4>
            <p>Direct to room delivery within 2–4 hours during campus store hours.</p>
          </div>
        </div>
        <div className="perk-banner-item">
          <CreditCard className="perk-banner-icon" size={24} />
          <div>
            <h4>Saved Cards &amp; Student Profiles</h4>
            <p>Save multiple cards securely in MongoDB for one-tap checkout.</p>
          </div>
        </div>
        <div className="perk-banner-item">
          <ShieldCheck className="perk-banner-icon" size={24} />
          <div>
            <h4>Exam Board Verified</h4>
            <p>Genuine Casio, Classmate &amp; lab gear approved for practicals.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
