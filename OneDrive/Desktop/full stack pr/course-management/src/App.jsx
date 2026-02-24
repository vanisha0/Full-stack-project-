import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CourseProvider, useCourse } from './context/CourseContext';
import { Navbar, Sidebar } from './components/common';
import { Login, Register } from './components/auth';
import { EducatorDashboard, StudentDashboard } from './components/dashboard';
import { CourseList, CourseDetail, CreateCourse } from './components/courses';
import { AssignmentSubmit, AssignmentGrade } from './components/assignments';
import Home from './pages/Home';
import './index.css';

const ProtectedRoute = ({ allowedRoles }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={user?.role === 'educator' ? '/educator/dashboard' : '/student/dashboard'} replace />;
  }

  return <Outlet />;
};

const DashboardLayout = () => {
  const { user } = useAuth();
  
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-main">
        {user?.role === 'educator' ? <EducatorDashboard /> : <StudentDashboard />}
      </main>
    </div>
  );
};

const CoursesPage = () => {
  const { courses } = useCourse();
  return (
    <div className="page-container">
      <CourseList courses={courses} showEnrollButton={true} />
    </div>
  );
};

const MyCoursesPage = () => {
  const { courses } = useCourse();
  return (
    <div className="page-container">
      <CourseList courses={courses} showEnrollButton={true} />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <Router>
          <div className="app">
            <Navbar />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Courses */}
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:id" element={
                <div className="page-container">
                  <CourseDetail />
                </div>
              } />
              <Route path="/courses/:courseId/assignments/:assignmentId/submit" element={
                <ProtectedRoute allowedRoles={['student']} />}>
                <Route index element={
                  <div className="page-container">
                    <AssignmentSubmit />
                  </div>
                } />
              </Route>
              <Route path="/courses/:courseId/assignments/:assignmentId/grade" element={
                <ProtectedRoute allowedRoles={['educator']} />}>
                <Route index element={
                  <div className="page-container">
                    <AssignmentGrade />
                  </div>
                } />
              </Route>

              {/* Educator Routes */}
              <Route element={<ProtectedRoute allowedRoles={['educator']} />}>
                <Route path="/educator/dashboard" element={<DashboardLayout />} />
                <Route path="/create-course" element={
                  <div className="page-container">
                    <CreateCourse />
                  </div>
                } />
                <Route path="/educator/assignments" element={
                  <div className="page-container">
                    <h2>All Assignments</h2>
                    <p>Grade submissions from all your courses.</p>
                  </div>
                } />
              </Route>

              {/* Student Routes */}
              <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                <Route path="/student/dashboard" element={<DashboardLayout />} />
                <Route path="/student/my-courses" element={<MyCoursesPage />} />
                <Route path="/student/assignments" element={
                  <div className="page-container">
                    <h2>My Assignments</h2>
                    <p>View and submit your assignments here.</p>
                  </div>
                } />
              </Route>

              {/* Protected Route for Assignment Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/courses/:courseId/assignments/:assignmentId/submit" element={
                  <div className="page-container">
                    <AssignmentSubmit />
                  </div>
                } />
                <Route path="/courses/:courseId/assignments/:assignmentId/grade" element={
                  <div className="page-container">
                    <AssignmentGrade />
                  </div>
                } />
              </Route>

              {/* Catch all - redirect to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </CourseProvider>
    </AuthProvider>
  );
}

export default App;
