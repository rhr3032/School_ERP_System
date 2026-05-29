import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import useAuthStore from './store/auth-store';
import Login from './pages/Login';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Classes from './pages/Classes';
import Library from './pages/Library';
import Transport from './pages/Transport';
import Hostel from './pages/Hostel';
import Attendance from './pages/Attendance';
import Exams from './pages/Exams';
import Results from './pages/Results';
import Fees from './pages/Fees';
import Payroll from './pages/Payroll';
import Timekeeping from './pages/Timekeeping';
import StaffQuarter from './pages/StaffQuarter';
import Complaints from './pages/Complaints';
import Evaluation from './pages/Evaluation';
import Accounts from './pages/Accounts';
import SettingsPage from './pages/Settings';
import Roles from './pages/Roles';
import Profile from './pages/Profile';
import {
  BookOpen,
  ClipboardList,
  FileText,
  Award,
  DollarSign,
  TrendingUp,
  Clock,
  Home,
  MessageSquare,
  Calendar,
  Settings,
  UserCog,
} from 'lucide-react';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="classes" element={<Classes />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="exams" element={<Exams />} />
          <Route path="results" element={<Results />} />
          <Route path="fees" element={<Fees />} />
          <Route path="payroll" element={<Payroll />} />
          <Route path="timekeeping" element={<Timekeeping />} />
          <Route path="library" element={<Library />} />
          <Route path="hostel" element={<Hostel />} />
          <Route path="staff-quarter" element={<StaffQuarter />} />
          <Route path="transport" element={<Transport />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="evaluation" element={<Evaluation />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="roles" element={<Roles />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}