import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCourse } from '../../context/CourseContext';
import { Button, Input, Card } from '../common';
import './AssignmentSubmit.css';

const AssignmentSubmit = () => {
  const { courseId, assignmentId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getCourseById, submitAssignment, getUserSubmission } = useCourse();
  
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const course = getCourseById(courseId);
  const assignment = course?.assignments.find(a => a.id === assignmentId);
  const existingSubmission = getUserSubmission(courseId, assignmentId, user?.id);

  if (!course || !assignment) {
    return (
      <div className="assignment-not-found">
        <h2>Assignment not found</h2>
        <Link to={`/courses/${courseId}`}>
          <Button>Back to Course</Button>
        </Link>
      </div>
    );
  }

  if (existingSubmission) {
    return (
      <div className="assignment-submit-page">
        <Card className="submission-card">
          <div className="assignment-header">
            <Link to={`/courses/${courseId}`} className="back-link">
              ← Back to Course
            </Link>
            <h1>{assignment.title}</h1>
            <p className="assignment-description">{assignment.description}</p>
            <div className="assignment-meta">
              <span>Due: {assignment.dueDate}</span>
              <span>Max Points: {assignment.maxPoints}</span>
            </div>
          </div>

          <div className="existing-submission">
            <h3>Your Submission</h3>
            <p className="submission-date">
              Submitted on: {existingSubmission.submittedAt}
            </p>
            <div className="submission-content">
              {existingSubmission.content}
            </div>
            
            {existingSubmission.grade !== null ? (
              <div className="grade-result">
                <h4>Grade: {existingSubmission.grade} / {assignment.maxPoints}</h4>
                <p><strong>Feedback:</strong> {existingSubmission.feedback || 'No feedback provided.'}</p>
              </div>
            ) : (
              <div className="pending-grade">
                <p>Your assignment is pending review.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    setTimeout(() => {
      submitAssignment(courseId, assignmentId, user.id, user.name, content);
      setSubmitted(true);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="assignment-submit-page">
      <Card className="submission-card">
        <div className="assignment-header">
          <Link to={`/courses/${courseId}`} className="back-link">
            ← Back to Course
          </Link>
          <h1>{assignment.title}</h1>
          <p className="assignment-description">{assignment.description}</p>
          <div className="assignment-meta">
            <span>Due: {assignment.dueDate}</span>
            <span>Max Points: {assignment.maxPoints}</span>
          </div>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="submission-form">
            <Input
              label="Your Submission"
              type="textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your assignment submission..."
              rows={10}
              required
            />

            <div className="file-upload">
              <label className="input-label">Attachments (Optional)</label>
              <div className="file-upload-area">
                <input
                  type="file"
                  id="file-upload"
                  className="file-input"
                  disabled
                />
                <label htmlFor="file-upload" className="file-label">
                  <span className="upload-icon">📎</span>
                  <span>Click to upload file (simulated)</span>
                </label>
              </div>
              <p className="file-hint">File upload is simulated for this demo.</p>
            </div>

            <div className="form-actions">
              <Button
                type="button"
                variant="ghost"
                onClick={() => navigate(-1)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                disabled={loading || !content.trim()}
              >
                {loading ? 'Submitting...' : 'Submit Assignment'}
              </Button>
            </div>
          </form>
        ) : (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h3>Assignment Submitted!</h3>
            <p>Your submission has been received and is pending review.</p>
            <Link to={`/courses/${courseId}`}>
              <Button variant="primary">Back to Course</Button>
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AssignmentSubmit;
