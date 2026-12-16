import { useEffect, useState } from "react";
import api from "../services/api";
import ResourceList from "../components/ResourceList";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

const Resources = () => {
  const [resources, setResources] = useState([]);

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    type: "",
    location: "",
    status: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch resources
  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      setError("");

      try {
        const params = {
          ...filters,
        };

        if (search.trim()) {
          params.search = search.trim();
        }

        const res = await api.get("/resources", {
          params,
        });

        setResources(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load resources.");
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchResources, 300);

    return () => clearTimeout(timeout);
  }, [search, filters]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");

    setFilters({
      type: "",
      location: "",
      status: "",
    });
  };

  // Count resources by status
  const totalResources = resources.length;

  const availableResources = resources.filter(
    (resource) => resource.status === "available"
  ).length;

  const maintenanceResources = resources.filter(
    (resource) => resource.status === "under_maintenance"
  ).length;

  const hasFilters =
    search.trim() ||
    filters.type ||
    filters.location ||
    filters.status;

  return (
    <div className="resources-page">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="resources-hero">
        <div className="resources-hero-overlay"></div>

        <div className="resources-hero-content">
          <p className="hero-eyebrow">
            SMART CAMPUS • RESOURCE MANAGEMENT
          </p>

          <h1>
            Discover Campus Resources
          </h1>

          <p className="hero-description">
            Find classrooms, seminar halls, laboratories,
            sports facilities and other campus resources.
            Check availability and request a booking in just
            a few clicks.
          </p>
        </div>
      </section>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}
      <main className="resources-content">

        {/* Header */}
        <div className="resources-heading-row">

          <div className="resources-heading">
            <p className="section-eyebrow">
              CAMPUS FACILITIES
            </p>

            <h2>
              Available Resources
            </h2>

            <p>
              Search and filter campus facilities based
              on your requirements.
            </p>
          </div>


          {/* Statistics */}
          <div className="resource-stat-box">
            <div className="resource-stat-number">
              {totalResources}
            </div>

            <div className="resource-stat-label">
              Resources
            </div>
          </div>

        </div>


        {/* =====================================================
            RESOURCE STATISTICS
        ====================================================== */}
        <div className="resource-mini-stats">

          <div className="mini-stat-card">
            <div className="mini-stat-icon available-icon">
              ✓
            </div>

            <div>
              <strong>{availableResources}</strong>
              <span>Available</span>
            </div>
          </div>


          <div className="mini-stat-card">
            <div className="mini-stat-icon maintenance-icon">
              🔧
            </div>

            <div>
              <strong>{maintenanceResources}</strong>
              <span>Maintenance</span>
            </div>
          </div>


          <div className="mini-stat-card">
            <div className="mini-stat-icon total-icon">
              🏫
            </div>

            <div>
              <strong>{totalResources}</strong>
              <span>Total Resources</span>
            </div>
          </div>

        </div>


        {/* =====================================================
            SEARCH & FILTER
        ====================================================== */}
        <section className="resource-filter-card">

          <div className="filter-heading">

            <div>
              <h3>
                Find a Resource
              </h3>

              <p>
                Search by name or narrow your results
                using filters.
              </p>
            </div>

            <div className="filter-heading-icon">
              🔎
            </div>

          </div>


          <div className="resource-filter-row">

            {/* Search */}
            <div className="resource-search-wrapper">

              <span className="search-icon">
                🔍
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search resources by name..."
                className="resource-search-input"
              />

            </div>


            {/* Type */}
            <select
              value={filters.type}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  type: e.target.value,
                })
              }
              className="resource-filter-select"
            >
              <option value="">
                All Types
              </option>

              <option value="Projector">
                Projector
              </option>

              <option value="Computer Lab">
                Computer Lab
              </option>

              <option value="Seminar Hall">
                Seminar Hall
              </option>

              <option value="Conference Room">
                Conference Room
              </option>

              <option value="Lab Equipment">
                Lab Equipment
              </option>

              <option value="Sports Facility">
                Sports Facility
              </option>

              <option value="Study Room">
                Study Room
              </option>

              <option value="Event Equipment">
                Event Equipment
              </option>
            </select>


            {/* Location */}
            <input
              type="text"
              value={filters.location}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  location: e.target.value,
                })
              }
              placeholder="Filter by location"
              className="resource-location-input"
            />


            {/* Status */}
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  status: e.target.value,
                })
              }
              className="resource-filter-select"
            >
              <option value="">
                All Statuses
              </option>

              <option value="available">
                Available
              </option>

              <option value="under_maintenance">
                Under Maintenance
              </option>
            </select>


            {/* Clear */}
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="clear-filters-button"
              >
                Clear
              </button>
            )}

          </div>

        </section>


        {/* =====================================================
            ERROR
        ====================================================== */}
        <ErrorMessage message={error} />


        {/* =====================================================
            RESOURCE RESULTS
        ====================================================== */}
        <section className="resource-results">

          {!loading && !error && (
            <div className="results-header">

              <div>
                <h3>
                  Campus Resources
                </h3>

                <p>
                  {totalResources === 0
                    ? "No resources found"
                    : `${totalResources} resource${
                        totalResources === 1 ? "" : "s"
                      } found`}
                </p>
              </div>

            </div>
          )}


          {loading ? (
            <LoadingSpinner />
          ) : resources.length === 0 ? (

            <div className="resources-empty-state">

              <div className="empty-icon">
                🔍
              </div>

              <h3>
                No resources found
              </h3>

              <p>
                Try changing your search or filter options.
              </p>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="empty-clear-button"
                >
                  Clear Filters
                </button>
              )}

            </div>

          ) : (
            <ResourceList resources={resources} />
          )}

        </section>

      </main>
    </div>
  );
};

export default Resources;