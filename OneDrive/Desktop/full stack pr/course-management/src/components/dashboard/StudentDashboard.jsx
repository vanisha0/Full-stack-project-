import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import { Link } from 'react-router-dom';
import { Button, Card } from '../common';
import './Dashboard.css';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { getEnrolledCourses, getStudentAnalytics } = useCourse();

  const enrolledCourses = getEnrolledCourses(user.id);
  const analytics = getStudentAnalytics(user.id);

  return (
    <div className="dashboard student-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user.name}!</h1>
          <p>Continue your learning journey</p>
        </div>
        <Link to="/courses">
          <Button variant="primary">Browse Courses</Button>
        </Link>
      </div>

      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalEnrolled}</span>
            <span className="stat-label">Enrolled Courses</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.completedCourses}</span>
            <span className="stat-label">Completed</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.totalProgress}%</span>
            <span className="stat-label">Overall Progress</span>
          </div>
        </Card>
        
        <Card className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <span className="stat-value">{analytics.averageGrade}%</span>
            <span className="stat-label">Average Grade</span>
          </div>
        </Card>
      </div>

      <div className="dashboard-content">
        <div className="main-section">
          <Card className="section-card">
            <div className="section-header">
              <h2>My Courses</h2>
              <Link to="/student/my-courses">
                <Button variant="ghost" size="small">View All</Button>
              </Link>
            </div>
            
            {enrolledCourses.length === 0 ? (
              <div className="empty-state">
                <p>You haven't enrolled in any courses yet.</p>
                <Link to="/courses">
                  <Button variant="primary">Browse Courses</Button>
                </Link>
              </div>
            ) : (
              <div className="course-list">
                {enrolledCourses.slice(0, 3).map(course => {
                  const enrollment = analytics.enrollments.find(
                    e => e.courseId === course.id
                  );
                  return (
                    <div key={course.id} className="course-item">
                      <img src={course.thumbnail} alt={course.title} className="course-thumb" />
                      <div className="course-info">
                        <h3>{course.title}</h3>
                        <div className="course-meta">
                          <span>By {course.instructorName}</span>
                        </div>
                        <div className="progress-section">
                          <div className="progress-bar">
                            <div 
                              className="progress-fill" 
                              style={{ width: `${enrollment?.progress || 0}%` }}
                            />
                          </div>
                          <span className="progress-text">{enrollment?.progress || 0}% complete</span>
                        </div>
                      </div>
                      <Link to={`/courses/${course.id}`}>
                        <Button variant="primary" size="small">Continue</Button>
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          {analytics.grades.length > 0 && (
            <Card className="section-card">
              <div className="section-header">
                <h2>Recent Grades</h2>
              </div>
              <div className="grades-list">
                {analytics.grades.slice(0, 3).map((grade, index) => (
                  <div key={index} className="grade-item">
                    <div className="grade-info">
                      <h4>{grade.assignmentTitle}</h4>
                      <p>{grade.courseName}</p>
                    </div>
                    <div className="grade-value">
                      <span className="grade-number">{grade.grade}</span>
                      <span className="grade-max">/ {grade.maxPoints}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="sidebar-section">
          <Card className="section-card">
            <div className="section-header">
              <h2>Learning Goals</h2>
            </div>
            <div className="goals-list">
              <div className="goal-item">
                <div className="goal-icon">🎯</div>
                <div className="goal-content">
                  <h4>Complete {analytics.inProgressCourses} courses in progress</h4>
                  <div className="progress-bar small">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${analytics.totalProgress}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="goal-item">
                <div className="goal-icon">🏆</div>
                <div className="goal-content">
                  <h4>Achieve {analytics.averageGrade}% average grade</h4>
                  <p>{analytics.grades.length > 0 ? 'Keep up the good work!' : 'No grades yet'}</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="section-card">
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <Link to="/courses" className="action-link">
                <span className="action-icon">🔍</span>
                <span>Browse Courses</span>
              </Link>
              <Link to="/student/my-courses" className="action-link">
                <span className="action-icon">📚</span>
                <span>My Courses</span>
              </Link>
              <Link to="/student/assignments" className="action-link">
                <span className="action-icon">📝</span>
                <span>View Assignments</span>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
