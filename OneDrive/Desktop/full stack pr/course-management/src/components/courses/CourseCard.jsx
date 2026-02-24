import { Link } from 'react-router-dom';
import { Card, Button } from '../common';
import './CourseCard.css';

const CourseCard = ({ 
  course, 
  progress, 
  onEnroll, 
  onUnenroll, 
  isEnrolled, 
  isEducator,
  showProgress = true
}) => {
  return (
    <Card className="course-card" hoverable>
      <div className="course-thumbnail">
        <img src={course.thumbnail} alt={course.title} />
        <span className="course-level">{course.level}</span>
      </div>
      
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">{course.description}</p>
        
        <div className="course-meta">
          <span className="course-instructor">
            👨‍🏫 {course.instructorName}
          </span>
          <span className="course-duration">
            ⏱️ {course.duration}
          </span>
          <span className="course-lessons">
            📚 {course.lessons.length} lessons
          </span>
        </div>

        {showProgress && progress !== undefined && (
          <div className="course-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="progress-text">{progress}% complete</span>
          </div>
        )}

        <div className="course-actions">
          <Link to={`/courses/${course.id}`}>
            <Button variant="primary" size="small">
              {isEnrolled ? 'Continue Learning' : 'View Course'}
            </Button>
          </Link>
          
          {!isEducator && !isEnrolled && onEnroll && (
            <Button 
              variant="outline" 
              size="small"
              onClick={() => onEnroll(course.id)}
            >
              Enroll Now
            </Button>
          )}

          {isEnrolled && onUnenroll && (
            <Button 
              variant="ghost" 
              size="small"
              onClick={() => onUnenroll(course.id)}
            >
              Unenroll
            </Button>
          )}
        </div>

        {course.enrolledStudents && (
          <div className="enrolled-count">
            👥 {course.enrolledStudents.length} students enrolled
          </div>
        )}
      </div>
    </Card>
  );
};

export default CourseCard;
