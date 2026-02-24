import { Link } from 'react-router-dom';
import { useCourse } from '../context/CourseContext';
import { CourseList } from '../components/courses';
import { Button } from '../components/common';
import './Home.css';

const Home = () => {
  const { courses } = useCourse();

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Learn Without Limits</h1>
          <p>Discover courses from top educators and start your learning journey today.</p>
          <div className="hero-actions">
            <Link to="/courses">
              <Button variant="primary" size="large">Browse Courses</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline" size="large">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Expert-Led Courses</h3>
            <p>Learn from experienced educators who are passionate about teaching.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Learn at Your Pace</h3>
            <p>Access course materials anytime and learn at your own speed.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Assignments & Grades</h3>
            <p>Submit assignments and receive feedback to improve your skills.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Track Progress</h3>
            <p>Monitor your learning progress and achieve your goals.</p>
          </div>
        </div>
      </section>

      <section className="courses-section">
        <div className="section-header">
          <h2>Featured Courses</h2>
          <Link to="/courses">
            <Button variant="ghost">View All →</Button>
          </Link>
        </div>
        <CourseList courses={courses.slice(0, 3)} showEnrollButton={false} showProgress={false} />
      </section>
    </div>
  );
};

export default Home;
