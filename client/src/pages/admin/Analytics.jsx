import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await api.get("/admin/analytics");
        setAnalytics(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load analytics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const bookingStatus = useMemo(() => {
    const items = analytics?.statusCounts || analytics?.bookingStatusCounts || [];

    return items.map((item) => ({
      label:
        item._id?.charAt(0).toUpperCase() +
          item._id?.slice(1) || "Unknown",
      value: item.count || 0,
      status: item._id,
    }));
  }, [analytics]);

  const resourceTypes = useMemo(() => {
    const items = analytics?.bookingsByResourceType || [];

    return items.map((item) => ({
      label: item._id || "Unknown",
      value: item.count || 0,
    }));
  }, [analytics]);

  const mostBooked = useMemo(() => {
    const items = analytics?.mostBookedResources || [];

    return items.map((resource) => ({
      ...resource,
      count: resource.bookingCount || resource.count || 0,
      name: resource.name || resource.resourceName || "Resource",
      location: resource.location || resource.type || "Campus Resource",
    }));
  }, [analytics]);

  const totalBookings = bookingStatus.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const approvedCount =
    bookingStatus.find(
      (item) => item.status === "approved"
    )?.value || 0;

  const pendingCount =
    bookingStatus.find(
      (item) => item.status === "pending"
    )?.value || 0;

  const rejectedCount =
    bookingStatus.find(
      (item) => item.status === "rejected"
    )?.value || 0;

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page analytics-page admin-resource-page">

      {/* HERO */}

      <section className="admin-resource-hero">
        <div className="admin-resource-hero-content">
          <div>
            <p className="admin-resource-eyebrow">
              SMART CAMPUS • SYSTEM ANALYTICS
            </p>

            <h1>Campus Analytics</h1>

            <p>
              Understand booking activity, resource usage
              and campus demand from one dashboard.
            </p>
          </div>

          <div className="admin-resource-hero-icon" aria-hidden="true">
            📊
          </div>
        </div>
      </section>

      <div className="admin-resource-heading">
        <div>
          <p className="admin-section-eyebrow">CAMPUS INSIGHTS</p>
          <h2>Analytics Overview</h2>
          <p>Explore booking trends and resource demand across campus.</p>
        </div>
      </div>

      <ErrorMessage message={error} />


      {/* SUMMARY */}

      <section className="analytics-summary">

        <div className="analytics-summary-card total">

          <div className="analytics-summary-icon">
            📋
          </div>

          <div>
            <span>Total Bookings</span>
            <strong>{totalBookings}</strong>
          </div>

        </div>


        <div className="analytics-summary-card approved">

          <div className="analytics-summary-icon">
            ✓
          </div>

          <div>
            <span>Approved</span>
            <strong>{approvedCount}</strong>
          </div>

        </div>


        <div className="analytics-summary-card pending">

          <div className="analytics-summary-icon">
            ⏳
          </div>

          <div>
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>

        </div>


        <div className="analytics-summary-card rejected">

          <div className="analytics-summary-icon">
            ×
          </div>

          <div>
            <span>Rejected</span>
            <strong>{rejectedCount}</strong>
          </div>

        </div>

      </section>


      {/* MAIN ANALYTICS GRID */}

      <section className="analytics-grid">


        {/* BOOKING STATUS */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>
              <div className="analytics-card-eyebrow">
                BOOKING ACTIVITY
              </div>

              <h2>Booking Status</h2>

              <p>
                Distribution of campus booking requests.
              </p>
            </div>

            <div className="analytics-card-icon">
              📋
            </div>

          </div>


          <div className="analytics-status-list">

            {bookingStatus.length === 0 ? (

              <div className="analytics-empty-small">
                No booking data available.
              </div>

            ) : (

              bookingStatus.map((item) => {

                const percentage =
                  totalBookings > 0
                    ? Math.round(
                        (item.value /
                          totalBookings) *
                          100
                      )
                    : 0;

                return (
                  <div
                    className="analytics-status-row"
                    key={item.status}
                  >

                    <div className="analytics-status-top">

                      <span>
                        {item.label}
                      </span>

                      <strong>
                        {item.value}
                      </strong>

                    </div>


                    <div className="analytics-progress">

                      <div
                        className={`analytics-progress-fill ${item.status}`}
                        style={{
                          width: `${percentage}%`,
                        }}
                      />

                    </div>


                    <small>
                      {percentage}% of bookings
                    </small>

                  </div>
                );
              })
            )}

          </div>

        </div>


        {/* RESOURCE TYPES */}

        <div className="analytics-card">

          <div className="analytics-card-header">

            <div>
              <div className="analytics-card-eyebrow">
                RESOURCE USAGE
              </div>

              <h2>Bookings by Resource Type</h2>

              <p>
                Which types of resources are being booked.
              </p>
            </div>

            <div className="analytics-card-icon">
              🏫
            </div>

          </div>


          <div className="analytics-type-list">

            {resourceTypes.length === 0 ? (

              <div className="analytics-empty-small">
                No resource type data available.
              </div>

            ) : (

              resourceTypes.map((item) => {

                const max =
                  Math.max(
                    ...resourceTypes.map(
                      (r) => r.value
                    ),
                    1
                  );

                const width =
                  (item.value / max) * 100;

                return (
                  <div
                    className="analytics-type-row"
                    key={item.label}
                  >

                    <div className="analytics-type-top">

                      <span>
                        {item.label}
                      </span>

                      <strong>
                        {item.value}
                      </strong>

                    </div>

                    <div className="analytics-type-bar">

                      <div
                        style={{
                          width: `${width}%`,
                        }}
                      />

                    </div>

                  </div>
                );
              })
            )}

          </div>

        </div>

      </section>


      {/* MOST BOOKED RESOURCES */}

      <section className="analytics-card analytics-most-booked">

        <div className="analytics-card-header">

          <div>
            <div className="analytics-card-eyebrow">
              RESOURCE DEMAND
            </div>

            <h2>Most Booked Resources</h2>

            <p>
              Resources receiving the highest number of
              booking requests.
            </p>
          </div>

          <div className="analytics-card-icon">
            ⭐
          </div>

        </div>


        {mostBooked.length === 0 ? (

          <div className="analytics-empty-small">
            No resource booking data available.
          </div>

        ) : (

          <div className="analytics-resource-ranking">

            {mostBooked.map((resource, index) => (

              <div
                className="analytics-resource-row"
                key={
                  resource._id ||
                  resource.resourceId ||
                  index
                }
              >

                <div className="analytics-resource-rank">
                  {index + 1}
                </div>


                <div className="analytics-resource-info">

                  <strong>
                    {resource.name ||
                      resource.resourceName ||
                      "Resource"}
                  </strong>

                  <span>
                    {resource.location ||
                      "Campus Resource"}
                  </span>

                </div>


                <div className="analytics-resource-count">

                  <strong>
                    {resource.count || 0}
                  </strong>

                  <span>
                    bookings
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>


      {/* EXPLANATION */}

      <section className="analytics-info">

        <div className="analytics-info-icon">
          💡
        </div>

        <div>

          <strong>
            About Campus Analytics
          </strong>

          <p>
            These analytics are generated from booking
            records stored in MongoDB. Administrators can
            use this information to understand resource
            demand and monitor booking activity.
          </p>

        </div>

      </section>

    </div>
  );
};

export default Analytics;