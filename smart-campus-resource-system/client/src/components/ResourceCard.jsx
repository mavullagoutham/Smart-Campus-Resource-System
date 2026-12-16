import { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const getResourceIcon = (type) => {
  switch (type) {
    case "Sports Facility":
      return "🏀";
    case "Computer Lab":
      return "💻";
    case "Projector":
      return "📽️";
    case "Seminar Hall":
      return "🏛️";
    case "Conference Room":
      return "🏢";
    case "Lab Equipment":
      return "🔬";
    case "Study Room":
      return "📚";
    case "Event Equipment":
      return "🎤";
    default:
      return "🏫";
  }
};

const ResourceCard = ({ resource }) => {
  const [imageError, setImageError] = useState(false);

  const isMaintenance = resource.status === "under_maintenance";

  const hasImage = resource.image && !imageError;

  return (
    <article className="resource-card">
      {/* Resource Image */}
      <div className="resource-image">
        {hasImage ? (
          <img
            src={resource.image}
            alt={resource.name}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="resource-image-placeholder">
            <span className="resource-icon">
              {getResourceIcon(resource.type)}
            </span>

            <span className="resource-placeholder-text">
              Campus Resource
            </span>
          </div>
        )}

        {/* Status */}
        <div className="resource-status">
          <StatusBadge status={resource.status} />
        </div>
      </div>

      {/* Resource Information */}
      <div className="resource-card-body">
        <p className="resource-type">
          {resource.type}
        </p>

        <h3 className="resource-name">
          {resource.name}
        </h3>

        <div className="resource-info">
          <div className="resource-info-item">
            <span className="info-icon">📍</span>
            <span>{resource.location}</span>
          </div>

          {resource.capacity > 0 && (
            <div className="resource-info-item">
              <span className="info-icon">👥</span>
              <span>Capacity: {resource.capacity}</span>
            </div>
          )}
        </div>

        {resource.description && (
          <p className="resource-description">
            {resource.description}
          </p>
        )}

        {isMaintenance && (
          <div className="maintenance-notice">
            🔧 Currently under maintenance
          </div>
        )}

        {/* Button */}
        <Link
          to={`/resources/${resource._id}`}
          className="resource-view-button"
        >
          <span>View Details</span>
          <span className="button-arrow">→</span>
        </Link>
      </div>
    </article>
  );
};

export default ResourceCard;