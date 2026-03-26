import { cancelToken } from "../services/api";
import "./TokenCard.css";

const STATUS_LABEL = {
  waiting:   "Waiting",
  serving:   "Now Serving",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function TokenCard({ queue, onCancelled }) {
  const handleCancel = async () => {
    if (!window.confirm("Cancel this token?")) return;
    try {
      await cancelToken(queue._id);
      onCancelled && onCancelled(queue._id);
    } catch (err) {
      alert("Failed to cancel token");
    }
  };

  return (
    <div className={`token-card token-card--${queue.status}`}>
      <div className="token-card__header">
        <div>
          <p className="token-card__code">{queue.tokenCode}</p>
          <p className="token-card__service">{queue.serviceName}</p>
        </div>
        <span className={`badge badge-${queue.status}`}>
          {STATUS_LABEL[queue.status]}
        </span>
      </div>

      <div className="token-card__info">
        <div className="token-card__info-item">
          <span className="info-label">Token #</span>
          <span className="info-value">{queue.tokenNumber}</span>
        </div>
        <div className="token-card__info-item">
          <span className="info-label">Position</span>
          <span className="info-value">{queue.position}</span>
        </div>
        <div className="token-card__info-item">
          <span className="info-label">Est. Time</span>
          <span className="info-value">{queue.estimatedTime || "—"}</span>
        </div>
        <div className="token-card__info-item">
          <span className="info-label">Date</span>
          <span className="info-value">{queue.date}</span>
        </div>
      </div>

      {queue.status === "waiting" && (
        <div className="token-card__footer">
          <button className="btn btn-danger btn-sm" onClick={handleCancel}>
            Cancel Token
          </button>
        </div>
      )}
    </div>
  );
}
