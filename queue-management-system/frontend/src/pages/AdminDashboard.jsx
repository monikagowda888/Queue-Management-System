import { useState, useEffect } from "react";
import { getAllQueues, updateQueueStatus } from "../services/api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // all, waiting, serving, completed

  useEffect(() => {
    fetchQueues();
    const interval = setInterval(fetchQueues, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, [filter]);

  const fetchQueues = async () => {
    try {
      const params = filter !== "all" ? { status: filter } : {};
      const res = await getAllQueues(params);
      setQueues(res.data.queues);
      setError("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch queues");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (queueId, newStatus) => {
    try {
      const res = await updateQueueStatus(queueId, newStatus);
      setQueues(queues.map(q => q._id === queueId ? res.data.queue : q));
    } catch (err) {
      setError("Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      waiting: "#3498db",
      serving: "#e67e22",
      completed: "#27ae60",
      cancelled: "#e74c3c",
    };
    return colors[status] || "#95a5a6";
  };

  const getStatusBadge = (status) => {
    const badges = {
      waiting: "⏳ Waiting",
      serving: "🔄 Serving",
      completed: "✅ Completed",
      cancelled: "❌ Cancelled",
    };
    return badges[status] || status;
  };

  if (loading) return <div className="admin-page"><div className="loading">Loading tokens...</div></div>;

  const stats = {
    total: queues.length,
    waiting: queues.filter(q => q.status === "waiting").length,
    serving: queues.filter(q => q.status === "serving").length,
    completed: queues.filter(q => q.status === "completed").length,
  };

  return (
    <div className="admin-page container">
      <div className="admin-header">
        <h1>📋 Admin Dashboard</h1>
        <p>Manage queue tokens and update their status</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Tokens</div>
        </div>
        <div className="stat-card waiting">
          <div className="stat-number">{stats.waiting}</div>
          <div className="stat-label">Waiting</div>
        </div>
        <div className="stat-card serving">
          <div className="stat-number">{stats.serving}</div>
          <div className="stat-label">Serving</div>
        </div>
        <div className="stat-card completed">
          <div className="stat-number">{stats.completed}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === "waiting" ? "active" : ""}`}
            onClick={() => setFilter("waiting")}
          >
            Waiting
          </button>
          <button 
            className={`filter-btn ${filter === "serving" ? "active" : ""}`}
            onClick={() => setFilter("serving")}
          >
            Serving
          </button>
          <button 
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="tokens-table">
        <table>
          <thead>
            <tr>
              <th>Token Code</th>
              <th>Customer</th>
              <th>Service</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {queues.length > 0 ? (
              queues.map((queue) => (
                <tr key={queue._id}>
                  <td className="token-code">
                    <strong>{queue.tokenCode}</strong>
                  </td>
                  <td>
                    <div className="customer-info">
                      <div>{queue.userName}</div>
                      <small>{queue.userPhone}</small>
                    </div>
                  </td>
                  <td>{queue.serviceName}</td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(queue.status) }}
                    >
                      {getStatusBadge(queue.status)}
                    </span>
                  </td>
                  <td className="action-buttons">
                    {queue.status === "waiting" && (
                      <button 
                        className="btn btn-sm btn-serving"
                        onClick={() => handleStatusUpdate(queue._id, "serving")}
                      >
                        🔄 Serving
                      </button>
                    )}
                    {queue.status === "serving" && (
                      <button 
                        className="btn btn-sm btn-completed"
                        onClick={() => handleStatusUpdate(queue._id, "completed")}
                      >
                        ✅ Complete
                      </button>
                    )}
                    {(queue.status === "waiting" || queue.status === "serving") && (
                      <button 
                        className="btn btn-sm btn-cancel"
                        onClick={() => handleStatusUpdate(queue._id, "cancelled")}
                      >
                        ❌ Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="no-data">No tokens found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
