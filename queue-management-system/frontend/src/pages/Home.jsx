import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import QueueStatus from "../components/QueueStatus";
import "./Home.css";

const FEATURES = [
  { icon: "🎫", title: "Instant Token",    desc: "Book your token in seconds, no waiting in physical lines." },
  { icon: "🕐", title: "Smart Slots",      desc: "Automatic time-slot assignment keeps things moving smoothly." },
  { icon: "🔔", title: "Live Alerts",      desc: "Get notified when your turn is near so you never miss it." },
  { icon: "📊", title: "Live Queue View",  desc: "See real-time queue status and how many people are ahead." },
];

export default function Home() {
  const { isAuth } = useAuth();

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <span className="hero__tag">Queue Management System</span>
            <h1 className="hero__title">Skip the line.<br />Book your spot.</h1>
            <p className="hero__sub">
              A modern, microservices-powered system that lets you book a service
              token, track your position in real time, and get notified when
              it's your turn — all from one place.
            </p>
            <div className="hero__actions">
              {isAuth ? (
                <Link to="/book" className="btn btn-primary btn-lg">Book a Token →</Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
                  <Link to="/login"    className="btn btn-outline btn-lg">Login</Link>
                </>
              )}
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__badge-wrap">
              <div className="hero__mock-card">
                <p className="mock-label">Your Token</p>
                <p className="mock-code">TKN-20240315-0007</p>
                <p className="mock-service">General Consultation</p>
                <div className="mock-stats">
                  <div><span className="mock-num">7</span><span className="mock-text">Position</span></div>
                  <div><span className="mock-num">3</span><span className="mock-text">Ahead</span></div>
                  <div><span className="mock-num">09:40</span><span className="mock-text">Est.</span></div>
                </div>
                <span className="badge badge-waiting">Waiting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Everything you need</h2>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <div key={f.title} className="feature-card card">
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Status checker */}
      <section className="status-section">
        <div className="container">
          <h2 className="section-title">Check a Token Status</h2>
          <QueueStatus />
        </div>
      </section>
    </div>
  );
}
