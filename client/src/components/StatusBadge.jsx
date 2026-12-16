// Maps a status string to a CSS class defined in index.css, so booking
// and resource statuses are always visually consistent across the app.
const STATUS_CLASS = {
  pending: "badge badge-pending",
  approved: "badge badge-approved",
  rejected: "badge badge-rejected",
  cancelled: "badge badge-cancelled",
  completed: "badge badge-completed",
  available: "badge badge-approved",
  under_maintenance: "badge badge-pending",
  ongoing: "badge badge-pending",
  resolved: "badge badge-approved",
};

const StatusBadge = ({ status }) => {
  const label = status ? status.replace("_", " ") : "unknown";
  return <span className={STATUS_CLASS[status] || "badge"}>{label}</span>;
};

export default StatusBadge;
