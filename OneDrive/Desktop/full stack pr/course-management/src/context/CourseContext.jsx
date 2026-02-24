import { createContext, useContext, useState, useEffect } from 'react';
import { initialCourses, initialEnrollments } from '../data/mockData';

const CourseContext = createContext(null);

export const useCourse = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourse must be used within a CourseProvider');
  }
  return context;
};

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedCourses = localStorage.getItem('courses');
    const storedEnrollments = localStorage.getItem('enrollments');
    
    setCourses(storedCourses ? JSON.parse(storedCourses) : initialCourses);
    setEnrollments(storedEnrollments ? JSON.parse(storedEnrollments) : initialEnrollments);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('courses', JSON.stringify(courses));
    }
  }, [courses, loading]);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('enrollments', JSON.stringify(enrollments));
    }
  }, [enrollments, loading]);

  // Course CRUD operations
  const createCourse = (courseData) => {
    const newCourse = {
      ...courseData,
      id: String(courses.length + 1),
      enrolledStudents: [],
      lessons: [],
      assignments: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setCourses([...courses, newCourse]);
    return newCourse;
  };

  const updateCourse = (courseId, updates) => {
    setCourses(courses.map(course => 
      course.id === courseId ? { ...course, ...updates } : course
    ));
  };

  const deleteCourse = (courseId) => {
    setCourses(courses.filter(course => course.id !== courseId));
  };

  const getCourseById = (courseId) => {
    return courses.find(course => course.id === courseId);
  };

  const getCoursesByInstructor = (instructorId) => {
    return courses.filter(course => course.instructorId === instructorId);
  };

  // Lesson operations
  const addLesson = (courseId, lessonData) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;

    const newLesson = {
      ...lessonData,
      id: `${courseId}-${course.lessons.length + 1}`,
      order: course.lessons.length + 1
    };

    const updatedLessons = [...course.lessons, newLesson];
    updateCourse(courseId, { lessons: updatedLessons });
    return newLesson;
  };

  const updateLesson = (courseId, lessonId, updates) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedLessons = course.lessons.map(lesson =>
      lesson.id === lessonId ? { ...lesson, ...updates } : lesson
    );
    updateCourse(courseId, { lessons: updatedLessons });
  };

  const deleteLesson = (courseId, lessonId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedLessons = course.lessons
      .filter(lesson => lesson.id !== lessonId)
      .map((lesson, index) => ({ ...lesson, order: index + 1 }));
    updateCourse(courseId, { lessons: updatedLessons });
  };

  // Assignment operations
  const addAssignment = (courseId, assignmentData) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;

    const newAssignment = {
      ...assignmentData,
      id: `${courseId}-a${course.assignments.length + 1}`,
      submissions: []
    };

    const updatedAssignments = [...course.assignments, newAssignment];
    updateCourse(courseId, { assignments: updatedAssignments });
    return newAssignment;
  };

  const updateAssignment = (courseId, assignmentId, updates) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedAssignments = course.assignments.map(assignment =>
      assignment.id === assignmentId ? { ...assignment, ...updates } : assignment
    );
    updateCourse(courseId, { assignments: updatedAssignments });
  };

  const deleteAssignment = (courseId, assignmentId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedAssignments = course.assignments.filter(
      assignment => assignment.id !== assignmentId
    );
    updateCourse(courseId, { assignments: updatedAssignments });
  };

  // Enrollment operations
  const enrollInCourse = (userId, courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course || course.enrolledStudents.includes(userId)) return false;

    const updatedStudents = [...course.enrolledStudents, userId];
    updateCourse(courseId, { enrolledStudents: updatedStudents });

    const newEnrollment = {
      userId,
      courseId,
      progress: 0,
      completedLessons: [],
      enrolledAt: new Date().toISOString().split('T')[0]
    };
    setEnrollments([...enrollments, newEnrollment]);
    return true;
  };

  const unenrollFromCourse = (userId, courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedStudents = course.enrolledStudents.filter(id => id !== userId);
    updateCourse(courseId, { enrolledStudents: updatedStudents });
    setEnrollments(enrollments.filter(e => !(e.userId === userId && e.courseId === courseId)));
  };

  const getEnrollment = (userId, courseId) => {
    return enrollments.find(e => e.userId === userId && e.courseId === courseId);
  };

  const getUserEnrollments = (userId) => {
    return enrollments.filter(e => e.userId === userId);
  };

  const getEnrolledCourses = (userId) => {
    const userEnrollments = enrollments.filter(e => e.userId === userId);
    return courses.filter(course => 
      userEnrollments.some(e => e.courseId === course.id)
    );
  };

  const updateProgress = (userId, courseId, lessonId) => {
    const enrollment = enrollments.find(e => e.userId === userId && e.courseId === courseId);
    if (!enrollment) return;

    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    if (!enrollment.completedLessons.includes(lessonId)) {
      const updatedCompletedLessons = [...enrollment.completedLessons, lessonId];
      const progress = Math.round((updatedCompletedLessons.length / course.lessons.length) * 100);

      const updatedEnrollment = {
        ...enrollment,
        completedLessons: updatedCompletedLessons,
        progress
      };

      setEnrollments(enrollments.map(e => 
        e.userId === userId && e.courseId === courseId ? updatedEnrollment : e
      ));
    }
  };

  // Assignment submission
  const submitAssignment = (courseId, assignmentId, userId, userName, content) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;

    const assignment = course.assignments.find(a => a.id === assignmentId);
    if (!assignment) return null;

    const submission = {
      id: `${assignmentId}-s${assignment.submissions.length + 1}`,
      studentId: userId,
      studentName: userName,
      content,
      submittedAt: new Date().toISOString().split('T')[0],
      grade: null,
      feedback: null
    };

    const updatedAssignments = course.assignments.map(a =>
      a.id === assignmentId
        ? { ...a, submissions: [...a.submissions, submission] }
        : a
    );
    updateCourse(courseId, { assignments: updatedAssignments });
    return submission;
  };

  const gradeSubmission = (courseId, assignmentId, submissionId, grade, feedback) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const updatedAssignments = course.assignments.map(a =>
      a.id === assignmentId
        ? {
            ...a,
            submissions: a.submissions.map(s =>
              s.id === submissionId
                ? { ...s, grade, feedback }
                : s
            )
          }
        : a
    );
    updateCourse(courseId, { assignments: updatedAssignments });
  };

  const getUserSubmission = (courseId, assignmentId, userId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;

    const assignment = course.assignments.find(a => a.id === assignmentId);
    if (!assignment) return null;

    return assignment.submissions.find(s => s.studentId === userId);
  };

  // Analytics
  const getInstructorAnalytics = (instructorId) => {
    const instructorCourses = courses.filter(c => c.instructorId === instructorId);
    const totalStudents = instructorCourses.reduce((sum, c) => sum + c.enrolledStudents.length, 0);
    const totalLessons = instructorCourses.reduce((sum, c) => sum + c.lessons.length, 0);
    const totalAssignments = instructorCourses.reduce((sum, c) => sum + c.assignments.length, 0);
    const totalSubmissions = instructorCourses.reduce((sum, c) => 
      sum + c.assignments.reduce((a, assign) => a + assign.submissions.length, 0), 0
    );

    return {
      totalCourses: instructorCourses.length,
      totalStudents,
      totalLessons,
      totalAssignments,
      totalSubmissions,
      courses
    };
  };

  const getStudentAnalytics = (userId) => {
    const userEnrollments = enrollments.filter(e => e.userId === userId);
    const enrolledCourses = courses.filter(c => 
      userEnrollments.some(e => e.courseId === c.id)
    );

    const completedCourses = userEnrollments.filter(e => e.progress === 100).length;
    const inProgressCourses = userEnrollments.filter(e => e.progress > 0 && e.progress < 100).length;
    const totalProgress = userEnrollments.length > 0
      ? Math.round(userEnrollments.reduce((sum, e) => sum + e.progress, 0) / userEnrollments.length)
      : 0;

    // Get grades from assignments
    const grades = [];
    enrolledCourses.forEach(course => {
      course.assignments.forEach(assignment => {
        assignment.submissions.forEach(submission => {
          if (submission.studentId === userId && submission.grade !== null) {
            grades.push({
              courseId: course.id,
              courseName: course.title,
              assignmentTitle: assignment.title,
              grade: submission.grade,
              maxPoints: assignment.maxPoints
            });
          }
        });
      });
    });

    const averageGrade = grades.length > 0
      ? Math.round(grades.reduce((sum, g) => sum + (g.grade / g.maxPoints * 100), 0) / grades.length)
      : 0;

    return {
      totalEnrolled: enrolledCourses.length,
      completedCourses,
      inProgressCourses,
      totalProgress,
      averageGrade,
      grades,
      enrollments: userEnrollments
    };
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        enrollments,
        loading,
        createCourse,
        updateCourse,
        deleteCourse,
        getCourseById,
        getCoursesByInstructor,
        addLesson,
        updateLesson,
        deleteLesson,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        enrollInCourse,
        unenrollFromCourse,
        getEnrollment,
        getUserEnrollments,
        getEnrolledCourses,
        updateProgress,
        submitAssignment,
        gradeSubmission,
        getUserSubmission,
        getInstructorAnalytics,
        getStudentAnalytics
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export default CourseContext;
