import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import CourseCard from './CourseCard';
import './CourseList.css';

const CourseList = ({ courses, showEnrollButton = true, showProgress = true }) => {
  const { user } = useAuth();
  const { enrollInCourse, unenrollFromCourse, getEnrollment } = useCourse();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'all') return matchesSearch;
    if (filter === 'enrolled') {
      return matchesSearch && course.enrolledStudents?.includes(user?.id);
    }
    if (filter === 'not-enrolled') {
      return matchesSearch && !course.enrolledStudents?.includes(user?.id);
    }
    return matchesSearch;
  });

  const handleEnroll = (courseId) => {
    enrollInCourse(user.id, courseId);
  };

  const handleUnenroll = (courseId) => {
    unenrollFromCourse(user.id, courseId);
  };

  const isEnrolled = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course?.enrolledStudents?.includes(user?.id);
  };

  return (
    <div className="course-list-container">
      <div className="course-list-header">
        <input
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        {showEnrollButton && (
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'enrolled' ? 'active' : ''}`}
              onClick={() => setFilter('enrolled')}
            >
              Enrolled
            </button>
            <button
              className={`filter-btn ${filter === 'not-enrolled' ? 'active' : ''}`}
              onClick={() => setFilter('not-enrolled')}
            >
              Available
            </button>
          </div>
        )}
      </div>

      {filteredCourses.length === 0 ? (
        <div className="no-courses">
          <p>No courses found matching your criteria.</p>
        </div>
      ) : (
        <div className="course-grid">
          {filteredCourses.map(course => {
            const enrollment = user ? getEnrollment(user.id, course.id) : null;
            return (
              <CourseCard
                key={course.id}
                course={course}
                progress={enrollment?.progress}
                isEnrolled={isEnrolled(course.id)}
                onEnroll={showEnrollButton ? handleEnroll : undefined}
                onUnenroll={showEnrollButton ? handleUnenroll : undefined}
                isEducator={user?.role === 'educator'}
                showProgress={showProgress}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CourseList;
