import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { bookToken } from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./BookToken.css";

const SERVICES = [
  "General Consultation",
  "Account Opening",
  "Loan Enquiry",
  "Bill Payment",
  "Document Verification",
  "Technical Support",
  "Customer Care",
  "Insurance Services",
];

export default function BookToken() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [serviceName, setServiceName] = useState("");
  const [booked, setBooked]           = useState(null);
  const [error, setError]             = useState("");
  const [loading, setLoading]         = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!serviceName) return setError("Please select a service");
    setError(""); setLoading(true);
    try {
      const res = await bookToken({
        userId:    user.id,
        userName:  user.name,
        userPhone: user.phone,
        serviceName,
      });
      setBooked(res.data.queue);
    } catch (err) {
      setError(err.response?.data?.error || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (booked) {
    return (
      <div className="book-page">
        <div className="container">
          <div className="book-success card">
            <div className="success-icon">🎉</div>
            <h2 className="success-title">Token Booked!</h2>
            <p className="success-sub">Your token has been successfully generated.</p>

            <div className="success-token-box">
              <p className="stoken-label">Your Token Code</p>
              <p className="stoken-code">{booked.tokenCode}</p>
            </div>

            <div className="success-details">
              <div className="sd-row"><span>Service</span><strong>{booked.serviceName}</strong></div>
              <div className="sd-row"><span>Token #</span><strong>{booked.tokenNumber}</strong></div>
              <div className="sd-row"><span>Position</span><strong>{booked.position}</strong></div>
              <div className="sd-row"><span>Est. Time</span><strong>{booked.estimatedTime || "Being assigned…"}</strong></div>
              <div className="sd-row"><span>Date</span><strong>{booked.date}</strong></div>
              <div className="sd-row"><span>Status</span><span className={`badge badge-${booked.status}`}>{booked.status}</span></div>
            </div>

            <p className="success-note">
              📱 You will be notified when your turn is near.
            </p>

            <div className="success-actions">
              <button className="btn btn-primary" onClick={() => navigate("/my-queue")}>
                View My Queue
              </button>
              <button className="btn btn-outline" onClick={() => { setBooked(null); setServiceName(""); }}>
                Book Another
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="book-page">
      <div className="container">
        <h1 className="page-title">Book a Token</h1>
        <p className="page-subtitle">Select a service and we'll assign you a token instantly.</p>

        <div className="book-grid">
          {/* Form */}
          <div className="card">
            <h2 className="book-section-title">Select Service</h2>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="services-grid">
                {SERVICES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`service-btn ${serviceName === s ? "selected" : ""}`}
                    onClick={() => setServiceName(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                className="btn btn-primary book-submit"
                type="submit"
                disabled={loading || !serviceName}
              >
                {loading ? "Booking…" : "Confirm & Get Token →"}
              </button>
            </form>
          </div>

          {/* Info panel */}
          <div className="book-info">
            <div className="card info-card">
              <h3 className="info-title">👤 Your Details</h3>
              <p className="info-row"><span>Name</span><strong>{user?.name}</strong></p>
              <p className="info-row"><span>Phone</span><strong>{user?.phone}</strong></p>
            </div>
            <div className="card info-card">
              <h3 className="info-title">ℹ️ How It Works</h3>
              <ol className="how-list">
                <li>Choose your service from the list</li>
                <li>Click <em>Confirm &amp; Get Token</em></li>
                <li>Receive your unique token code</li>
                <li>Track your live queue position</li>
                <li>Get notified when it's your turn</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
