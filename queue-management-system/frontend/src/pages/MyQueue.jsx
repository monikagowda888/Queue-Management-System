import { useState, useEffect, useCallback } from "react";
import { getUserQueues } from "../services/api";
import { useAuth } from "../context/AuthContext";
import TokenCard from "../components/TokenCard";
import QueueStatus from "../components/QueueStatus";
import "./MyQueue.css";

const FILTERS = ["all", "waiting", "serving", "completed", "cancelled"];

export default function MyQueue() {
  const { user } = useAuth();
  const [queues, setQueues]   = useState([]);
  const [filter, setFilter]   = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState("");

  const fetchQueues = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await getUserQueues(user.id);
      setQueues(res.data.queues);
    } catch (err) {
      setError("Failed to load your queue tokens.");
    } finally {
      setLoading(false);
    }
  }, [user.id]);

  useEffect(() => { fetchQueues(); }, [fetchQueues]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchQueues, 30000);
    return () => clearInterval(interval);
  }, [fetchQueues]);

  const handleCancelled = (id) =>
    setQueues((prev) =>
      prev.map((q) => (q._id === id ? { ...q, status: "cancelled" } : q))
    );

  const filtered = filter === "all"
    ? queues
    : queues.filter((q) => q.status === filter);

  const counts = FILTERS.reduce((acc, f) => {
    acc[f] = f === "all" ? queues.length : queues.filter((q) => q.status === f).length;
    return acc;
  }, {});

  const activeToken = queues.find(
    (q) => q.status === "waiting" || q.status === "serving"
  );

  return (
    <div className="myqueue-page">
      <div className="container">
        {/* Header */}
        <div className="myqueue-header">
          <div>
            <h1 className="page-title">My Queue</h1>
            <p className="page-subtitle">
              All your tokens — live status updates every 30 s
            </p>
          </div>
          <button
            className="btn btn-outline refresh-btn"
            onClick={fetchQueues}
            disabled={loading}
          >
            {loading ? "⟳ Refreshing…" : "⟳ Refresh"}
          </button>
        </div>

        {/* Active token banner */}
        {activeToken && (
          <div className="active-banner">
            <div className="active-banner__left">
              <span className="active-dot" />
              <div>
                <p className="active-label">Active Token</p>
                <p className="active-code">{activeToken.tokenCode}</p>
              </div>
            </div>
            <div className="active-banner__right">
              <span>Position <strong>{activeToken.position}</strong></span>
              <span>Est. <strong>{activeToken.estimatedTime || "—"}</strong></span>
              <span className={`badge badge-${activeToken.status}`}>
                {activeToken.status}
              </span>
            </div>
          </div>
        )}

        <div className="myqueue-grid">
          {/* Token list */}
          <div>
            {/* Filter tabs */}
            <div className="filter-tabs">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  className={`filter-tab ${filter === f ? "active" : ""}`}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                  {counts[f] > 0 && (
                    <span className="filter-count">{counts[f]}</span>
                  )}
                </button>
              ))}
            </div>

            {/* Content */}
            {error && <div className="alert alert-error">{error}</div>}

            {loading ? (
              <div className="spinner" />
            ) : filtered.length === 0 ? (
              <div className="empty-state card">
                <span className="empty-icon">🎫</span>
                <h3>No tokens found</h3>
                <p>
                  {filter === "all"
                    ? "You haven't booked any tokens yet."
                    : `No tokens with status "${filter}".`}
                </p>
              </div>
            ) : (
              <div className="token-list">
                {filtered.map((q) => (
                  <TokenCard
                    key={q._id}
                    queue={q}
                    onCancelled={handleCancelled}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="myqueue-sidebar">
            <QueueStatus />

            <div className="card stats-card">
              <h3 className="stats-title">📊 Summary</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-num">{counts.all}</span>
                  <span className="stat-label">Total</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num waiting">{counts.waiting}</span>
                  <span className="stat-label">Waiting</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num serving">{counts.serving}</span>
                  <span className="stat-label">Serving</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num completed">{counts.completed}</span>
                  <span className="stat-label">Done</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
