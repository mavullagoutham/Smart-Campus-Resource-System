import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import ErrorMessage from "../../components/ErrorMessage";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const studentCount = users.filter(
    (user) => user.role === "student"
  ).length;

  const facultyCount = users.filter(
    (user) => user.role === "faculty"
  ).length;

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const filteredUsers = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesRole =
        !roleFilter ||
        user.role === roleFilter;

      const matchesSearch =
        !searchText ||
        user.name
          ?.toLowerCase()
          .includes(searchText) ||
        user.email
          ?.toLowerCase()
          .includes(searchText);

      return matchesRole && matchesSearch;
    });
  }, [users, search, roleFilter]);

  const getRoleLabel = (role) => {
    switch (role) {
      case "student":
        return "Student";

      case "faculty":
        return "Faculty";

      case "admin":
        return "Administrator";

      default:
        return role || "Unknown";
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "student":
        return "🎓";

      case "faculty":
        return "👨‍🏫";

      case "admin":
        return "🛡️";

      default:
        return "👤";
    }
  };

  const getInitials = (name) => {
    if (!name) return "U";

    const words = name.trim().split(" ");

    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();
  };

  const formatJoinedDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="page manage-users-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="manage-users-hero">

        <div>
          <div className="manage-users-eyebrow">
            SMART CAMPUS • USER ADMINISTRATION
          </div>

          <h1>Manage Users</h1>

          <p>
            View students, faculty members and administrators
            registered in the Smart Campus system.
          </p>
        </div>

        <div className="manage-users-hero-icon">
          👥
        </div>

      </section>


      {/* =====================================================
          ERROR
          ===================================================== */}

      <ErrorMessage message={error} />


      {/* =====================================================
          STATISTICS
          ===================================================== */}

      <section className="manage-users-stats">

        <div className="manage-user-stat-card users-total">

          <div className="manage-user-stat-icon">
            👥
          </div>

          <div>
            <span>Total Users</span>
            <strong>{users.length}</strong>
          </div>

        </div>


        <div className="manage-user-stat-card users-students">

          <div className="manage-user-stat-icon">
            🎓
          </div>

          <div>
            <span>Students</span>
            <strong>{studentCount}</strong>
          </div>

        </div>


        <div className="manage-user-stat-card users-faculty">

          <div className="manage-user-stat-icon">
            👨‍🏫
          </div>

          <div>
            <span>Faculty</span>
            <strong>{facultyCount}</strong>
          </div>

        </div>


        <div className="manage-user-stat-card users-admins">

          <div className="manage-user-stat-icon">
            🛡️
          </div>

          <div>
            <span>Administrators</span>
            <strong>{adminCount}</strong>
          </div>

        </div>

      </section>


      {/* =====================================================
          SEARCH / FILTER
          ===================================================== */}

      <section className="manage-users-filter-card">

        <div className="manage-users-filter-heading">

          <div>
            <h2>Find a User</h2>

            <p>
              Search by name or email and filter users by role.
            </p>
          </div>

          <div className="manage-users-filter-icon">
            🔎
          </div>

        </div>


        <div className="manage-users-filter-controls">

          <div className="manage-users-search">

            <span>🔎</span>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search by name or email..."
            />

            {search && (
              <button
                type="button"
                className="manage-users-clear-search"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}

          </div>


          <select
            className="manage-users-role-filter"
            value={roleFilter}
            onChange={(e) =>
              setRoleFilter(e.target.value)
            }
          >
            <option value="">
              All Roles
            </option>

            <option value="student">
              Students
            </option>

            <option value="faculty">
              Faculty
            </option>

            <option value="admin">
              Administrators
            </option>
          </select>

        </div>

      </section>


      {/* =====================================================
          USER DIRECTORY
          ===================================================== */}

      <section className="manage-users-list-section">

        <div className="manage-users-section-heading">

          <div>
            <div className="manage-users-section-eyebrow">
              USER DIRECTORY
            </div>

            <h2>
              {filteredUsers.length}{" "}
              {filteredUsers.length === 1
                ? "User"
                : "Users"}
            </h2>

            <p>
              {search || roleFilter
                ? "Showing users that match your filters."
                : "All registered Smart Campus users."}
            </p>
          </div>

        </div>


        {filteredUsers.length === 0 ? (

          <div className="manage-users-empty">

            <div className="manage-users-empty-icon">
              👤
            </div>

            <h3>No users found</h3>

            <p>
              Try changing your search or role filter.
            </p>

            {(search || roleFilter) && (
              <button
                className="manage-users-clear-filter-btn"
                onClick={() => {
                  setSearch("");
                  setRoleFilter("");
                }}
              >
                Clear Filters
              </button>
            )}

          </div>

        ) : (

          <div className="manage-users-table-wrapper">

            <table className="manage-users-table">

              <thead>

                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>

              </thead>


              <tbody>

                {filteredUsers.map((user) => (

                  <tr key={user._id}>

                    {/* User */}

                    <td>

                      <div className="manage-user-cell">

                        <div
                          className={`manage-user-avatar role-${user.role}`}
                        >
                          {getInitials(user.name)}
                        </div>

                        <div>

                          <strong>
                            {user.name}
                          </strong>

                          <small>
                            {getRoleIcon(user.role)}{" "}
                            {getRoleLabel(user.role)}
                          </small>

                        </div>

                      </div>

                    </td>


                    {/* Email */}

                    <td>

                      <div className="manage-user-email">
                        {user.email}
                      </div>

                    </td>


                    {/* Role */}

                    <td>

                      <span
                        className={`manage-user-role-badge role-badge-${user.role}`}
                      >
                        {getRoleIcon(user.role)}{" "}
                        {getRoleLabel(user.role)}
                      </span>

                    </td>


                    {/* Joined */}

                    <td>

                      <div className="manage-user-joined">
                        📅{" "}
                        {formatJoinedDate(
                          user.createdAt
                        )}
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

      <section className="manage-users-info-panel">

        <div className="manage-users-info-icon">
          💡
        </div>

        <div>

          <strong>
            User access and roles
          </strong>

          <p>
            Students and faculty can access campus resources
            and submit bookings. Administrators can manage
            resources, bookings, maintenance and system data.
          </p>

        </div>

        <div className="manage-users-role-summary">

          <span>
            Students
            <strong>{studentCount}</strong>
          </span>

          <span>
            Faculty
            <strong>{facultyCount}</strong>
          </span>

          <span>
            Admins
            <strong>{adminCount}</strong>
          </span>

        </div>

      </section>

    </div>
  );
};

export default ManageUsers;