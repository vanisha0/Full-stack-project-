import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import { Button, Input, Card } from '../common';
import { categories, levels } from '../../data/mockData';
import './CreateCourse.css';

const CreateCourse = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { createCourse, addLesson, addAssignment } = useCourse();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: categories[0],
    level: levels[0],
    duration: '',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop'
  });
  
  const [lessons, setLessons] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [activeSection, setActiveSection] = useState('details');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.duration.trim()) newErrors.duration = 'Duration is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddLesson = () => {
    const newLesson = {
      title: '',
      content: '',
      duration: '',
      videoUrl: ''
    };
    setLessons([...lessons, { ...newLesson, id: lessons.length + 1 }]);
  };

  const handleLessonChange = (index, field, value) => {
    const updatedLessons = [...lessons];
    updatedLessons[index][field] = value;
    setLessons(updatedLessons);
  };

  const handleRemoveLesson = (index) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const handleAddAssignment = () => {
    const newAssignment = {
      title: '',
      description: '',
      dueDate: '',
      maxPoints: 100
    };
    setAssignments([...assignments, { ...newAssignment, id: assignments.length + 1 }]);
  };

  const handleAssignmentChange = (index, field, value) => {
    const updatedAssignments = [...assignments];
    updatedAssignments[index][field] = value;
    setAssignments(updatedAssignments);
  };

  const handleRemoveAssignment = (index) => {
    setAssignments(assignments.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setActiveSection('details');
      return;
    }

    const courseData = {
      ...formData,
      instructorId: user.id,
      instructorName: user.name,
      lessons: lessons.map((l, i) => ({
        ...l,
        id: `temp-${i}`,
        order: i + 1
      })),
      assignments: assignments.map((a, i) => ({
        ...a,
        id: `temp-a-${i}`,
        submissions: []
      }))
    };

    const newCourse = createCourse(courseData);
    
    // Add lessons with proper IDs
    lessons.forEach(lesson => {
      addLesson(newCourse.id, {
        title: lesson.title,
        content: lesson.content,
        duration: lesson.duration,
        videoUrl: lesson.videoUrl
      });
    });

    // Add assignments with proper IDs
    assignments.forEach(assignment => {
      addAssignment(newCourse.id, {
        title: assignment.title,
        description: assignment.description,
        dueDate: assignment.dueDate,
        maxPoints: assignment.maxPoints
      });
    });

    navigate(`/courses/${newCourse.id}`);
  };

  return (
    <div className="create-course">
      <div className="create-course-header">
        <h1>Create New Course</h1>
        <p>Fill in the details to create your new course</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-sections">
          <div className="section-tabs">
            <button
              type="button"
              className={`section-tab ${activeSection === 'details' ? 'active' : ''}`}
              onClick={() => setActiveSection('details')}
            >
              Course Details
            </button>
            <button
              type="button"
              className={`section-tab ${activeSection === 'lessons' ? 'active' : ''}`}
              onClick={() => setActiveSection('lessons')}
            >
              Lessons ({lessons.length})
            </button>
            <button
              type="button"
              className={`section-tab ${activeSection === 'assignments' ? 'active' : ''}`}
              onClick={() => setActiveSection('assignments')}
            >
              Assignments ({assignments.length})
            </button>
          </div>

          {activeSection === 'details' && (
            <Card className="section-card">
              <div className="form-grid">
                <Input
                  label="Course Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter course title"
                  error={errors.title}
                  required
                />

                <div className="form-group">
                  <label className="input-label">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="input-label">Level</label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {levels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                <Input
                  label="Duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  placeholder="e.g., 8 weeks"
                  error={errors.duration}
                  required
                />

                <div className="form-group full-width">
                  <Input
                    label="Description"
                    name="description"
                    type="textarea"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe what students will learn"
                    error={errors.description}
                    required
                    rows={4}
                  />
                </div>

                <div className="form-group full-width">
                  <Input
                    label="Thumbnail URL"
                    name="thumbnail"
                    value={formData.thumbnail}
                    onChange={handleChange}
                    placeholder="Enter image URL"
                  />
                </div>
              </div>
            </Card>
          )}

          {activeSection === 'lessons' && (
            <Card className="section-card">
              <div className="items-header">
                <h3>Lessons</h3>
                <Button type="button" variant="outline" onClick={handleAddLesson}>
                  + Add Lesson
                </Button>
              </div>

              {lessons.length === 0 ? (
                <div className="empty-items">
                  <p>No lessons added yet. Add lessons to your course.</p>
                </div>
              ) : (
                <div className="items-list">
                  {lessons.map((lesson, index) => (
                    <div key={index} className="item-card">
                      <div className="item-header">
                        <span className="item-number">Lesson {index + 1}</span>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => handleRemoveLesson(index)}
                        >
                          ×
                        </button>
                      </div>
                      <div className="item-form">
                        <Input
                          label="Title"
                          value={lesson.title}
                          onChange={(e) => handleLessonChange(index, 'title', e.target.value)}
                          placeholder="Lesson title"
                        />
                        <Input
                          label="Duration"
                          value={lesson.duration}
                          onChange={(e) => handleLessonChange(index, 'duration', e.target.value)}
                          placeholder="e.g., 15 min"
                        />
                        <Input
                          label="Video URL"
                          value={lesson.videoUrl}
                          onChange={(e) => handleLessonChange(index, 'videoUrl', e.target.value)}
                          placeholder="Video URL (optional)"
                        />
                        <Input
                          label="Content"
                          type="textarea"
                          value={lesson.content}
                          onChange={(e) => handleLessonChange(index, 'content', e.target.value)}
                          placeholder="Lesson content"
                          rows={3}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {activeSection === 'assignments' && (
            <Card className="section-card">
              <div className="items-header">
                <h3>Assignments</h3>
                <Button type="button" variant="outline" onClick={handleAddAssignment}>
                  + Add Assignment
                </Button>
              </div>

              {assignments.length === 0 ? (
                <div className="empty-items">
                  <p>No assignments added yet. Add assignments to your course.</p>
                </div>
              ) : (
                <div className="items-list">
                  {assignments.map((assignment, index) => (
                    <div key={index} className="item-card">
                      <div className="item-header">
                        <span className="item-number">Assignment {index + 1}</span>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => handleRemoveAssignment(index)}
                        >
                          ×
                        </button>
                      </div>
                      <div className="item-form">
                        <Input
                          label="Title"
                          value={assignment.title}
                          onChange={(e) => handleAssignmentChange(index, 'title', e.target.value)}
                          placeholder="Assignment title"
                        />
                        <Input
                          label="Description"
                          type="textarea"
                          value={assignment.description}
                          onChange={(e) => handleAssignmentChange(index, 'description', e.target.value)}
                          placeholder="Assignment instructions"
                          rows={3}
                        />
                        <div className="form-row">
                          <Input
                            label="Due Date"
                            type="date"
                            value={assignment.dueDate}
                            onChange={(e) => handleAssignmentChange(index, 'dueDate', e.target.value)}
                          />
                          <Input
                            label="Max Points"
                            type="number"
                            value={assignment.maxPoints}
                            onChange={(e) => handleAssignmentChange(index, 'maxPoints', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="form-actions">
          <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create Course
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateCourse;
