import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import LandingPage from './pages/LandingPage/LandingPage';
import JobSeekerDashboard from './pages/JobSeeker/JobSeekerDashboard';
import SavedJobs from './pages/JobSeeker/SavedJobs';
import UserProfile from './pages/JobSeeker/UserProfile';
import JobDetails from './pages/JobSeeker/JobDetails';
import Signup from "./pages/Auth/SignUp"
import Login from './pages/Auth/Login';
import EmployerDashboard from './pages/Employer/EmployerDashboard';
import JobPostingForm from './pages/Employer/JobPostingForm';
import ManageJobs from './pages/Employer/ManageJobs';
import ApplicationViewer from './pages/Employer/ApplicationViewer';
import EmployerProfilePage from './pages/Employer/EmployerProfilePage';
import ProtectedRoute from './routes/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import ApplicationsStatus from './pages/JobSeeker/ApplicationsStatus';

function App() {
  const { user } = useAuth();

  // Helper: where to send a logged-in user based on role
  const getDashboardPath = () => {
    if (!user) return '/';
    return user.role === 'employer' ? '/employer-dashboard' : '/find-jobs';
  };

  return (
    <div className="min-h-screen bg-[#060F0B] text-[#F2F6F3]">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth routes — redirect if already logged in */}
        <Route
          path="/signup"
          element={user ? <Navigate to={getDashboardPath()} replace /> : <Signup />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to={getDashboardPath()} replace /> : <Login />}
        />

       

        <Route path="/find-jobs" element={user?<JobSeekerDashboard />:<Navigate to="/login" replace />} />
        <Route path="/job/:id" element={<JobDetails />} />

        {/* Protected Job Seeker Routes */}
        <Route element={<ProtectedRoute requiredRole="jobseeker" />}>
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/profile" element={<UserProfile />} />
           <Route path="/user/application-status" element={<ApplicationsStatus/>} />
        </Route>

        {/* Protected Employer Routes */}
        <Route element={<ProtectedRoute requiredRole="employer" />}>
          <Route path="/employer-dashboard" element={<EmployerDashboard />} />
          <Route path="/post-job" element={<JobPostingForm />} />
          <Route path="/manage-jobs" element={<ManageJobs />} />
          <Route path="/applicants" element={<ApplicationViewer />} />
          <Route path="/company-profile" element={<EmployerProfilePage />} />
        </Route>

        {/* Catch all routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontSize: '13px',
            background: '#091510',
            color: '#F2F6F3',
            border: '1px solid rgba(52, 211, 153, 0.28)',
            borderRadius: '12px',
          },
          success: {
            iconTheme: {
              primary: '#34D399',
              secondary: '#06130D',
            },
          },
          error: {
            iconTheme: {
              primary: '#F87171',
              secondary: '#06130D',
            },
          },
        }}
      />
    </div>
  );
}

export default App;