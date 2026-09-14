import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import MainLayout from './components/layout/MainLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

import Home from './pages/Home';
import BrowseEvents from './pages/BrowseEvents';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import MpesaPending from './pages/MpesaPending';
import MyTickets from './pages/MyTickets';
import TicketDetail from './pages/TicketDetail';
import Profile from './pages/Profile';
import VerifyTicket from './pages/VerifyTicket';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvent';
import OrganizerEvents from './pages/OrganizerEvents';
import ManageAttendees from './pages/ManageAttendees';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminEvents from './pages/AdminEvents';
import AdminCreateEvent from './pages/AdminCreateEvent';
import NotFound from './pages/NotFound';
import Unauthorized from './pages/Unauthorized';
import ErrorBoundary from './components/ui/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: 'DM Sans, system-ui, sans-serif',
            fontWeight: '600',
            fontSize: '14px',
            borderRadius: '12px',
            border: '1px solid rgba(23,33,43,0.08)',
            boxShadow: '0 8px 24px -4px rgba(23,33,43,0.12)',
          },
          success: {
            iconTheme: { primary: '#3abf99', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ed6049', secondary: '#fff' },
          },
        }}
      />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="events" element={<BrowseEvents />} />
          <Route path="events/:id" element={<EventDetails />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="unauthorized" element={<Unauthorized />} />
          {/* Public ticket verification — no login needed */}
          <Route path="verify/:id" element={<VerifyTicket />} />

          {/* Guest-accessible: checkout flow (auth check is handled inside the page) */}
          <Route path="checkout" element={<Checkout />} />
          <Route path="checkout/mpesa-pending" element={<MpesaPending />} />

          {/* Authenticated-only routes (any role: attendee, organizer, admin) */}
          <Route element={<ProtectedRoute />}>
            <Route path="my-tickets" element={<MyTickets />} />
            <Route path="my-tickets/:id" element={<TicketDetail />} />
            <Route path="profile" element={<Profile />} />
          </Route>

        </Route>

        {/* Organizer dashboard (role-protected) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={['organizer']}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="create" element={<CreateEvent />} />
          <Route path="edit/:id" element={<EditEvent />} />
          <Route path="events" element={<OrganizerEvents />} />
          <Route path="events/:id/attendees" element={<ManageAttendees />} />
        </Route>

        {/* Admin panel (role-protected) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="events/create" element={<AdminCreateEvent />} />
          {/* Admin can also edit events via the organizer's edit page */}
          <Route path="events/edit/:id" element={<EditEvent />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}
