import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCourse } from '../../context/CourseContext';
import { Button, Input, Card } from '../common';
import './AssignmentGrade.css';

const AssignmentGrade = () => {
  const { courseId, assignmentId } = useParams();
  const { getCourseById, gradeSubmission } = useCourse();
  
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [saving, setSaving] = useState(false);

  const course = getCourseById(courseId);
  const assignment = course?.assignments.find(a => a.id === assignmentId);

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

  const handleGrade = (submission) => {
    setSelectedSubmission(submission);
    setGrade(submission.grade || '');
    setFeedback(submission.feedback || '');
  };

  const handleSave = () => {
    if (selectedSubmission && grade !== '') {
      setSaving(true);
      setTimeout(() => {
        gradeSubmission(courseId, assignmentId, selectedSubmission.id, parseInt(grade), feedback);
        setSaving(false);
        setSelectedSubmission(null);
      }, 500);
    }
  };

  return (
    <div className="assignment-grade-page">
      <Card className="grade-card">
        <div className="grade-header">
          <Link to={`/courses/${courseId}`} className="back-link">
            ← Back to Course
          </Link>
          <h1>{assignment.title}</h1>
          <p className="assignment-description">{assignment.description}</p>
          <div className="assignment-stats">
            <span>Total Submissions: {assignment.submissions.length}</span>
            <span>Max Points: {assignment.maxPoints}</span>
          </div>
        </div>

        {assignment.submissions.length === 0 ? (
          <div className="no-submissions">
            <p>No submissions yet for this assignment.</p>
          </div>
        ) : (
          <div className="submissions-list">
            <h3>Submissions ({assignment.submissions.length})</h3>
            {assignment.submissions.map((submission, index) => (
              <div 
                key={submission.id} 
                className={`submission-item ${selectedSubmission?.id === submission.id ? 'selected' : ''}`}
              >
                <div className="submission-header" onClick={() => handleGrade(submission)}>
                  <div className="submission-info">
                    <span className="submission-number">#{index + 1}</span>
                    <div className="submission-details">
                      <h4>{submission.studentName}</h4>
                      <span className="submission-date">Submitted: {submission.submittedAt}</span>
                    </div>
                  </div>
                  <div className="submission-status">
                    {submission.grade !== null ? (
                      <span className="graded-badge">
                        {submission.grade}/{assignment.maxPoints}
                      </span>
                    ) : (
                      <span className="pending-badge">Pending</span>
                    )}
                  </div>
                </div>

                {selectedSubmission?.id === submission.id && (
                  <div className="grading-form">
                    <div className="submission-content">
                      <h5>Submission Content:</h5>
                      <p>{submission.content}</p>
                    </div>
                    
                    <div className="grade-inputs">
                      <Input
                        label="Grade"
                        type="number"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        placeholder="Enter grade"
                        min={0}
                        max={assignment.maxPoints}
                      />
                      <Input
                        label="Feedback"
                        type="textarea"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Provide feedback..."
                        rows={4}
                      />
                    </div>

                    <div className="grading-actions">
                      <Button
                        variant="ghost"
                        onClick={() => setSelectedSubmission(null)}
                      >
                        Cancel
                      </Button>
                      <Button
                        variant="primary"
                        onClick={handleSave}
                        disabled={saving || grade === ''}
                      >
                        {saving ? 'Saving...' : 'Save Grade'}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AssignmentGrade;
