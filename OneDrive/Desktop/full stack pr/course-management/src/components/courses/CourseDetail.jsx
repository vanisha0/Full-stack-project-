import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import { Button, Card } from '../common';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { 
    getCourseById, 
    enrollInCourse, 
    unenrollFromCourse,
    updateProgress,
    getEnrollment
  } = useCourse();
  
  const [activeTab, setActiveTab] = useState('lessons');
  const [selectedLesson, setSelectedLesson] = useState(null);

  const course = getCourseById(id);
  const enrollment = user ? getEnrollment(user.id, course?.id) : null;
  const isEnrolled = course?.enrolledStudents?.includes(user?.id);
  const isOwner = course?.instructorId === user?.id;

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course not found</h2>
        <Link to="/courses">
          <Button>Back to Courses</Button>
        </Link>
      </div>
    );
  }

  const handleEnroll = () => {
    enrollInCourse(user.id, course.id);
  };

  const handleUnenroll = () => {
    unenrollFromCourse(user.id, course.id);
  };

  const handleCompleteLesson = (lessonId) => {
    if (user && isEnrolled) {
      updateProgress(user.id, course.id, lessonId);
    }
  };

  return (
    <div className="course-detail">
      <div className="course-hero">
        <img src={course.thumbnail} alt={course.title} className="hero-image" />
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="course-category">{course.category}</span>
            <h1>{course.title}</h1>
            <p className="course-description">{course.description}</p>
            
            <div className="course-info">
              <span>👨‍🏫 {course.instructorName}</span>
              <span>⏱️ {course.duration}</span>
              <span>📚 {course.lessons.length} lessons</span>
              <span>📝 {course.assignments.length} assignments</span>
              <span>👥 {course.enrolledStudents.length} students</span>
            </div>

            {!isOwner && !isEnrolled && (
              <Button variant="primary" size="large" onClick={handleEnroll}>
                Enroll Now
              </Button>
            )}

            {!isOwner && isEnrolled && (
              <div className="enrolled-actions">
                <Link to={`/courses/${course.id}/learn`}>
                  <Button variant="primary" size="large">
                    Continue Learning
                  </Button>
                </Link>
                <Button variant="outline" onClick={handleUnenroll}>
                  Unenroll
                </Button>
              </div>
            )}

            {isOwner && (
              <Link to={`/courses/${course.id}/edit`}>
                <Button variant="outline">Edit Course</Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      {isEnrolled && (
        <div className="progress-section">
          <div className="progress-info">
            <span>Your Progress</span>
            <span className="progress-percentage">{enrollment?.progress || 0}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${enrollment?.progress || 0}%` }}
            />
          </div>
        </div>
      )}

      <div className="course-content">
        <div className="content-tabs">
          <button
            className={`tab-btn ${activeTab === 'lessons' ? 'active' : ''}`}
            onClick={() => setActiveTab('lessons')}
          >
            Lessons ({course.lessons.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'assignments' ? 'active' : ''}`}
            onClick={() => setActiveTab('assignments')}
          >
            Assignments ({course.assignments.length})
          </button>
        </div>

        {activeTab === 'lessons' && (
          <div className="lessons-section">
            {course.lessons.length === 0 ? (
              <div className="empty-state">
                <p>No lessons available yet.</p>
              </div>
            ) : (
              <div className="lessons-list">
                {course.lessons.map((lesson, index) => {
                  const isCompleted = enrollment?.completedLessons?.includes(lesson.id);
                  return (
                    <Card 
                      key={lesson.id} 
                      className={`lesson-card ${selectedLesson?.id === lesson.id ? 'selected' : ''}`}
                      onClick={() => setSelectedLesson(lesson)}
                    >
                      <div className="lesson-header">
                        <span className="lesson-number">{index + 1}</span>
                        <div className="lesson-info">
                          <h3>{lesson.title}</h3>
                          <span className="lesson-duration">⏱️ {lesson.duration}</span>
                        </div>
                        {isEnrolled && (
                          <button
                            className={`complete-btn ${isCompleted ? 'completed' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCompleteLesson(lesson.id);
                            }}
                          >
                            {isCompleted ? '✓ Completed' : 'Mark Complete'}
                          </button>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="assignments-section">
            {course.assignments.length === 0 ? (
              <div className="empty-state">
                <p>No assignments available yet.</p>
              </div>
            ) : (
              <div className="assignments-list">
                {course.assignments.map(assignment => {
                  const submission = assignment.submissions.find(
                    s => s.studentId === user?.id
                  );
                  return (
                    <Card key={assignment.id} className="assignment-card">
                      <div className="assignment-header">
                        <h3>{assignment.title}</h3>
                        <span className="due-date">Due: {assignment.dueDate}</span>
                      </div>
                      <p className="assignment-description">{assignment.description}</p>
                      <div className="assignment-meta">
                        <span>Max Points: {assignment.maxPoints}</span>
                        {submission && (
                          <span className={submission.grade !== null ? 'graded' : 'pending'}>
                            {submission.grade !== null 
                              ? `Grade: ${submission.grade}/${assignment.maxPoints}` 
                              : 'Submitted - Pending Review'}
                          </span>
                        )}
                      </div>
                      {isEnrolled && !submission && (
                        <Link to={`/courses/${course.id}/assignments/${assignment.id}/submit`}>
                          <Button variant="primary" size="small">Submit Assignment</Button>
                        </Link>
                      )}
                      {submission && submission.grade !== null && (
                        <div className="submission-feedback">
                          <strong>Feedback:</strong> {submission.feedback}
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;
