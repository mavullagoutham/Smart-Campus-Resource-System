import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import StatusBadge from "../../components/StatusBadge";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const emptyForm = {
  resource: "",
  reason: "",
  startDate: "",
  expectedReturnDate: "",
};

const Maintenance = () => {
  const [records, setRecords] = useState([]);
  const [resources, setResources] = useState([]);

  const [form, setForm] = useState(emptyForm);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const fetchAll = async () => {
    setLoading(true);
    setError("");

    try {
      const [recordsRes, resourcesRes] = await Promise.all([
        api.get("/maintenance"),
        api.get("/resources"),
      ]);

      setRecords(recordsRes.data);
      setResources(resourcesRes.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load maintenance data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    setFormError("");
    setError("");

    if (!form.resource) {
      setFormError("Please select a resource.");
      return;
    }

    if (!form.reason.trim()) {
      setFormError("Please enter a maintenance reason.");
      return;
    }

    if (!form.startDate || !form.expectedReturnDate) {
      setFormError("Please select both maintenance dates.");
      return;
    }

    if (form.expectedReturnDate < form.startDate) {
      setFormError(
        "Expected return date cannot be earlier than the start date."
      );
      return;
    }

    setSubmitting(true);

    try {
      await api.post("/maintenance", {
        ...form,
        reason: form.reason.trim(),
      });

      setForm(emptyForm);

      await fetchAll();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
          "Could not create maintenance record."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResolve = async (recordId) => {
    const confirmed = window.confirm(
      "Mark this maintenance record as resolved? The resource will become available for booking again."
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await api.put(`/maintenance/${recordId}`, {
        status: "resolved",
      });

      await fetchAll();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not resolve maintenance record."
      );
    }
  };

  const handleDelete = async (recordId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this maintenance record?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await api.delete(`/maintenance/${recordId}`);

      await fetchAll();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not delete maintenance record."
      );
    }
  };

  const filteredRecords = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return records.filter((record) => {
      const matchesStatus =
        !statusFilter ||
        record.status === statusFilter;

      const matchesSearch =
        !searchText ||
        record.resource?.name
          ?.toLowerCase()
          .includes(searchText) ||
        record.resource?.type
          ?.toLowerCase()
          .includes(searchText) ||
        record.resource?.location
          ?.toLowerCase()
          .includes(searchText) ||
        record.reason
          ?.toLowerCase()
          .includes(searchText);

      return matchesStatus && matchesSearch;
    });
  }, [records, search, statusFilter]);

  const ongoingCount = records.filter(
    (record) => record.status === "ongoing"
  ).length;

  const resolvedCount = records.filter(
    (record) => record.status === "resolved"
  ).length;

  const underMaintenanceCount = resources.filter(
    (resource) => resource.status === "under_maintenance"
  ).length;

  const availableResourcesCount = resources.filter(
    (resource) => resource.status === "available"
  ).length;

  const availableResources = resources.filter(
    (resource) => resource.status === "available"
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page maintenance-page admin-resource-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="admin-resource-hero">
        <div className="admin-resource-hero-content">
          <div>
            <p className="admin-resource-eyebrow">
              SMART CAMPUS • FACILITY OPERATIONS
            </p>

            <h1>Maintenance Management</h1>

            <p>
              Keep campus resources available, maintained and ready
              for students and faculty.
            </p>
          </div>

          <div className="admin-resource-hero-icon" aria-hidden="true">
            🔧
          </div>
        </div>
      </section>

      <div className="admin-resource-heading">
        <div>
          <p className="admin-section-eyebrow">FACILITY OPERATIONS</p>
          <h2>Maintenance Overview</h2>
          <p>Track maintenance work and resource availability.</p>
        </div>
      </div>

      {/* =====================================================
          ERROR
          ===================================================== */}

      <ErrorMessage message={error} />


      {/* =====================================================
          STATISTICS
          ===================================================== */}

      <section className="maintenance-stats">

        <div className="maintenance-stat-card maintenance-total">

          <div className="maintenance-stat-icon">
            🔧
          </div>

          <div>
            <span>Maintenance Records</span>
            <strong>{records.length}</strong>
          </div>

        </div>


        <div className="maintenance-stat-card maintenance-ongoing">

          <div className="maintenance-stat-icon">
            🛠️
          </div>

          <div>
            <span>Ongoing</span>
            <strong>{ongoingCount}</strong>
          </div>

        </div>


        <div className="maintenance-stat-card maintenance-resolved">

          <div className="maintenance-stat-icon">
            ✓
          </div>

          <div>
            <span>Resolved</span>
            <strong>{resolvedCount}</strong>
          </div>

        </div>


        <div className="maintenance-stat-card maintenance-resources">

          <div className="maintenance-stat-icon">
            🏫
          </div>

          <div>
            <span>Resources Under Maintenance</span>
            <strong>{underMaintenanceCount}</strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          CREATE MAINTENANCE
          ===================================================== */}

      <section className="maintenance-create-card">

        <div className="maintenance-card-heading">

          <div className="maintenance-heading-icon">
            🛠️
          </div>

          <div>
            <h2>Schedule Resource Maintenance</h2>

            <p>
              Mark an available resource as temporarily unavailable.
            </p>
          </div>

        </div>


        {formError && (
          <div className="maintenance-form-error">
            ⚠️ {formError}
          </div>
        )}


        <form
          className="maintenance-form"
          onSubmit={handleCreate}
        >

          {/* Resource */}

          <div className="maintenance-form-group">

            <label htmlFor="maintenance-resource">
              Resource <span>*</span>
            </label>

            <select
              id="maintenance-resource"
              name="resource"
              value={form.resource}
              onChange={handleChange}
              required
            >
              <option value="">
                Select an available resource
              </option>

              {availableResources.map((resource) => (
                <option
                  key={resource._id}
                  value={resource._id}
                >
                  {resource.name} — {resource.location}
                </option>
              ))}
            </select>

            {availableResources.length === 0 && (
              <small className="maintenance-help-warning">
                All resources are currently under maintenance.
              </small>
            )}

          </div>


          {/* Reason */}

          <div className="maintenance-form-group">

            <label htmlFor="maintenance-reason">
              Maintenance Reason <span>*</span>
            </label>

            <input
              id="maintenance-reason"
              type="text"
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="e.g. Projector replacement or electrical repair"
              maxLength="200"
              required
            />

          </div>


          {/* Dates */}

          <div className="maintenance-date-grid">

            <div className="maintenance-form-group">

              <label htmlFor="maintenance-start">
                Start Date <span>*</span>
              </label>

              <input
                id="maintenance-start"
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
              />

            </div>


            <div className="maintenance-form-group">

              <label htmlFor="maintenance-return">
                Expected Return Date <span>*</span>
              </label>

              <input
                id="maintenance-return"
                type="date"
                name="expectedReturnDate"
                value={form.expectedReturnDate}
                min={form.startDate || undefined}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          {/* Submit */}

          <div className="maintenance-form-footer">

            <div>
              <strong>Resource availability</strong>

              <p>
                Once submitted, this resource will immediately
                become unavailable for new bookings.
              </p>
            </div>

            <button
              type="submit"
              className="maintenance-submit-btn"
              disabled={
                submitting ||
                availableResources.length === 0
              }
            >
              {submitting
                ? "Scheduling..."
                : "🔧 Schedule Maintenance"}
            </button>

          </div>

        </form>

      </section>


      {/* =====================================================
          SEARCH / FILTER
          ===================================================== */}

      <section className="maintenance-filter-card">

        <div className="maintenance-filter-heading">

          <div>
            <h2>Maintenance Records</h2>

            <p>
              Search and manage resource maintenance history.
            </p>
          </div>

          <div className="maintenance-filter-icon">
            🔎
          </div>

        </div>


        <div className="maintenance-filter-controls">

          <div className="maintenance-search">

            <span>🔎</span>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search resource, location or reason..."
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="maintenance-clear-search"
              >
                ×
              </button>
            )}

          </div>


          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="maintenance-status-filter"
          >
            <option value="">
              All Statuses
            </option>

            <option value="ongoing">
              Ongoing
            </option>

            <option value="resolved">
              Resolved
            </option>
          </select>

        </div>

      </section>


      {/* =====================================================
          RECORDS
          ===================================================== */}

      <section className="maintenance-records-section">

        <div className="maintenance-record-count">

          <div>
            <div className="maintenance-section-eyebrow">
              MAINTENANCE HISTORY
            </div>

            <h2>
              {filteredRecords.length}{" "}
              {filteredRecords.length === 1
                ? "Record"
                : "Records"}
            </h2>
          </div>

          <span>
            {underMaintenanceCount} resource
            {underMaintenanceCount === 1
              ? ""
              : "s"} currently unavailable
          </span>

        </div>


        {filteredRecords.length === 0 ? (

          <div className="maintenance-empty">

            <div className="maintenance-empty-icon">
              ✓
            </div>

            <h3>No maintenance records found</h3>

            <p>
              Try changing your search or status filter.
            </p>

            {(search || statusFilter) && (
              <button
                className="maintenance-clear-filter-btn"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("");
                }}
              >
                Clear Filters
              </button>
            )}

          </div>

        ) : (

          <div className="maintenance-table-wrapper">

            <table className="maintenance-table">

              <thead>

                <tr>
                  <th>Resource</th>
                  <th>Reason</th>
                  <th>Start Date</th>
                  <th>Expected Return</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>

              </thead>


              <tbody>

                {filteredRecords.map((record) => (

                  <tr key={record._id}>

                    {/* Resource */}

                    <td>

                      <div className="maintenance-resource-cell">

                        <div className="maintenance-resource-icon">
                          {record.resource?.type ===
                          "Sports Facility"
                            ? "🏀"
                            : record.resource?.type ===
                              "Computer Lab"
                            ? "💻"
                            : record.resource?.type ===
                              "Projector"
                            ? "🎥"
                            : "🏫"}
                        </div>

                        <div>

                          <strong>
                            {record.resource?.name ||
                              "Resource removed"}
                          </strong>

                          <small>
                            {record.resource?.location ||
                              "Location unavailable"}
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* Reason */}

                    <td>

                      <div
                        className="maintenance-reason-cell"
                        title={record.reason}
                      >
                        {record.reason}
                      </div>

                    </td>


                    {/* Start */}

                    <td>

                      <div className="maintenance-date-cell">
                        📅 {record.startDate}
                      </div>

                    </td>


                    {/* Return */}

                    <td>

                      <div className="maintenance-date-cell">
                        📅 {record.expectedReturnDate}
                      </div>

                    </td>


                    {/* Status */}

                    <td>
                      <StatusBadge
                        status={record.status}
                      />
                    </td>


                    {/* Actions */}

                    <td>

                      <div className="maintenance-actions">

                        {record.status === "ongoing" && (
                          <button
                            className="maintenance-resolve-btn"
                            onClick={() =>
                              handleResolve(record._id)
                            }
                          >
                            ✓ Resolve
                          </button>
                        )}

                        {record.status === "resolved" && (
                          <span className="maintenance-resolved-label">
                            Resolved
                          </span>
                        )}

                        <button
                          className="maintenance-delete-btn"
                          onClick={() =>
                            handleDelete(record._id)
                          }
                        >
                          🗑️ Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>


      {/* =====================================================
          INFORMATION PANEL
          ===================================================== */}

      <section className="maintenance-info-panel">

        <div className="maintenance-info-icon">
          💡
        </div>

        <div>

          <strong>
            How maintenance affects bookings
          </strong>

          <p>
            When a resource is marked under maintenance,
            students and faculty cannot submit new booking
            requests for it. Resolving the maintenance record
            automatically makes the resource available again.
          </p>

        </div>

        <div className="maintenance-availability">

          <span>
            Available Resources
            <strong>{availableResourcesCount}</strong>
          </span>

          <span>
            Under Maintenance
            <strong>{underMaintenanceCount}</strong>
          </span>

        </div>

      </section>

    </div>
  );
};

export default Maintenance;