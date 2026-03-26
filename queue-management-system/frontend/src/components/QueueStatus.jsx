import { useState } from "react";
import { getQueueStatus } from "../services/api";
import "./QueueStatus.css";

export default function QueueStatus() {
  const [tokenCode, setTokenCode] = useState("");
  const [result, setResult]       = useState(null);
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);

  const handleCheck = async (e) => {
    e.preventDefault();
    if (!tokenCode.trim()) return;
    setLoading(true); setError(""); setResult(null);
    try {
      const res = await getQueueStatus(tokenCode.trim().toUpperCase());
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Token not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="queue-status card">
      <h3 className="qs-title">🔍 Check Queue Status</h3>
      <form onSubmit={handleCheck} className="qs-form">
        <input
          className="form-control"
          placeholder="Enter Token Code e.g. TKN-20240315-0001"
          value={tokenCode}
          onChange={(e) => setTokenCode(e.target.value)}
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Checking…" : "Check"}
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {result && (
        <div className="qs-result">
          <div className="qs-result__top">
            <div>
              <p className="qs-token-code">{result.queue.tokenCode}</p>
              <p className="qs-service">{result.queue.serviceName}</p>
            </div>
            <span className={`badge badge-${result.queue.status}`}>
              {result.queue.status}
            </span>
          </div>

          <div className="qs-stats">
            <div className="qs-stat">
              <span className="qs-stat__num">{result.queue.tokenNumber}</span>
              <span className="qs-stat__label">Your Token</span>
            </div>
            <div className="qs-stat">
              <span className="qs-stat__num">{result.aheadCount}</span>
              <span className="qs-stat__label">Ahead of You</span>
            </div>
            <div className="qs-stat">
              <span className="qs-stat__num">{result.queue.estimatedTime || "—"}</span>
              <span className="qs-stat__label">Est. Time</span>
            </div>
          </div>

          {result.aheadCount <= 2 && result.queue.status === "waiting" && (
            <div className="qs-alert">
              🔔 <strong>Almost your turn!</strong> Please be ready.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
