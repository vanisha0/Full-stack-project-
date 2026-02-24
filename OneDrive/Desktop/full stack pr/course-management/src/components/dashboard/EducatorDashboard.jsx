import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import { Link } from 'react-router-dom';
import { Button, Card } from '../common';
import './Dashboard.css';

const EducatorDashboard = () => {
  const { user } = useAuth();
  const { getCoursesByInstructor, getInstructorAnalytics } = useCourse();

  const instructorCourses = getCoursesByInstructor(user.id);
  const analytics = getInstructorAnalytics(user.id);

  // Get pending submissions across all courses
  const pendingSubmissions = [];
  instructorCourses.forEach(course => {
    course.assignments.forEach(assignment => {
      assignment.submissions.forEach(submission => {
        if (submission.grade === null) {
          pendingSubmissions.push({
            ...submission,
            courseName: course.title,
            assignmentTitle: assignment.title,
            courseId: course.id,
            assignmentId: assignment.id
          });
        }
      });
    });
  });

  return (
    <div className="dashboard educator-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user.name}!</h1>
          <p>Here's an overview of your teaching activities</p>
        </div>
        <Link to="/create-course">
          <Button variant="primary">+ Create New Course</Button>
        </Link>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalCourses}</span>
            <span className="stat-label">Total Courses</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalStudents}</span>
            <span className="stat-label">Enrolled Students</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalAssignments}</span>
            <span className="stat-label">Assignments</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalSubmissions}</span>
            <span className="stat-label">Total Submissions</span>
          </div>
        </Card>
      </div>

      <div className="dashboard-content">
        <div className="main-section">
          <Card className="section-card">
            <div className="section-header">
              <h2>Your Courses</h2>
              <Link to="/courses">
                <Button variant="ghost" size="small">View All</Button>
              </Link>
            </div>
            
            {instructorCourses.length === 0 ? (
              <div className="empty-state">
                <p>You haven't created any courses yet.</p>
                <Link to="/create-course">
                  <Button variant="primary">Create Your First Course</Button>
                </Link>
              </div>
            ) : (
              <div className="course-list">
                {instructorCourses.slice(0, 3).map(course => (
                  <div key={course.id} className="course-item">
                    <img src={course.thumbnail} alt={course.title} className="course-thumb" />
                    <div className="course-info">
                      <h3>{course.title}</h3>
                      <div className="course-meta">
                        <span>{course.lessons.length} lessons</span>
                        <span>{course.assignments.length} assignments</span>
                        <span>{course.enrolledStudents.length} students</span>
                      </div>
                    </div>
                    <Link to={`/courses/${course.id}`}>
                      <Button variant="outline" size="small">Manage</Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="sidebar-section">
          <Card className="section-card">
            <div className="section-header">
              <h2>Pending Reviews</h2>
            </div>
            
            {pendingSubmissions.length === 0 ? (
              <div className="empty-state small">
                <p>No pending submissions to review.</p>
              </div>
            ) : (
              <div className="submissions-list">
                {pendingSubmissions.slice(0, 5).map((submission, index) => (
                  <div key={index} className="submission-item">
                    <div className="submission-info">
                      <h4>{submission.studentName}</h4>
                      <p>{submission.assignmentTitle}</p>
                      <span className="course-name">{submission.courseName}</span>
                    </div>
                    <Link to={`/courses/${submission.courseId}/assignments/${submission.assignmentId}/grade`}>
                      <Button variant="outline" size="small">Grade</Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="section-card">
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <Link to="/create-course" className="action-link">
                <span className="action-icon">➕</span>
                <span>Create Course</span>
              </Link>
              <Link to="/courses" className="action-link">
                <span className="action-icon">📚</span>
                <span>View All Courses</span>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EducatorDashboard;
