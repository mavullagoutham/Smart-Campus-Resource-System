import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import BookResource from "./pages/BookResource";
import MyBookings from "./pages/MyBookings";
import BookingHistory from "./pages/BookingHistory";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageResources from "./pages/admin/ManageResources";
import ResourceForm from "./pages/admin/ResourceForm";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageUsers from "./pages/admin/ManageUsers";
import Maintenance from "./pages/admin/Maintenance";
import Analytics from "./pages/admin/Analytics";
import AdminSupport from "./pages/admin/AdminSupport";
import About from "./pages/About";
import Help from "./pages/Help";
import Guidelines from "./pages/Guidelines";



// Wraps every /admin/* page with the Sidebar + admin-only protection,
// so each admin page component itself stays focused on its own content.
const AdminLayout = ({ children }) => (
  <ProtectedRoute adminOnly>
    <div className="admin-layout">
      <Sidebar />
      <div className="admin-content">{children}</div>
    </div>
  </ProtectedRoute>
);

function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />

      <main className="main-content">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />

          {/* Logged-in user (student/faculty/admin) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/book/:id"
            element={
              <ProtectedRoute>
                <BookResource />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking-history"
            element={
              <ProtectedRoute>
                <BookingHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Admin only */}
          <Route
            path="/admin"
            element={
              <AdminLayout>
                <AdminDashboard />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/resources"
            element={
              <AdminLayout>
                <ManageResources />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/resources/new"
            element={
              <AdminLayout>
                <ResourceForm />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/resources/:id/edit"
            element={
              <AdminLayout>
                <ResourceForm />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <AdminLayout>
                <ManageBookings />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminLayout>
                <ManageUsers />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/maintenance"
            element={
              <AdminLayout>
                <Maintenance />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <AdminLayout>
                <Analytics />
              </AdminLayout>
            }
          />
          <Route
            path="/admin/support"
            element={
              <AdminLayout>
                <AdminSupport />
              </AdminLayout>
            }
          />
          {/* 404 fallback */}
          <Route path="*" element={<p className="page">Page not found.</p>} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
