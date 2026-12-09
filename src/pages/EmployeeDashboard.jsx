import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabase';
import './EmployeeDashboard.css';

function EmployeeDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const employeeId = user?.employeeId;
  const employeeName = user?.employeeName || 'Employee';

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  useEffect(() => {
    let isMounted = true;

    const fetchEmployeeReviews = async () => {
      setLoading(true);
      setErrorMessage('');

      if (!employeeId) {
        setReviews([]);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .eq('employee_id', employeeId)
          .order('review_month', { ascending: false });

        if (error) throw error;

        if (isMounted) {
          setReviews(data || []);
        }
      } catch (error) {
        console.error('Error fetching reviews:', error.message);

        if (isMounted) {
          setErrorMessage(
            'Unable to load your performance reviews. Please try again.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchEmployeeReviews();

    return () => {
      isMounted = false;
    };
  }, [employeeId, retryCount]);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  const formatMonth = (month) => {
    if (!month) return '—';

    return new Date(`${month}-01T00:00:00`).toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  };

  const getAverage = (review) => {
    const total =
      Number(review.output_quality) +
      Number(review.attendance) +
      Number(review.teamwork);

    return (total / 3).toFixed(1);
  };

  const averagePerformance = reviews.length > 0
    ? (
        reviews.reduce((total, review) => {
          return total +
            Number(review.output_quality) +
            Number(review.attendance) +
            Number(review.teamwork);
        }, 0) / (reviews.length * 3)
      ).toFixed(1)
    : '--';

  const latestReview = reviews.length > 0 ? reviews[0] : null;

  const employeeInitials = employeeName
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="employee-layout">

      {/* Sidebar */}
      <aside className="employee-sidebar">
        <div className="employee-brand">
          <div className="employee-brand-icon">C</div>
          <div className="employee-logo">
            Crystal <span>People</span>
          </div>
        </div>

        <div className="employee-sidebar-label">WORKSPACE</div>

        <nav className="employee-nav">
          <a href="/employee" className="active">
            <span className="nav-icon">▦</span>
            My Dashboard
          </a>

          <a href="/employee">
            <span className="nav-icon">▤</span>
            Performance History
          </a>

          <a href="/employee">
            <span className="nav-icon">✉</span>
            Manager Feedback
          </a>
        </nav>

        <div className="employee-sidebar-bottom">
          <div className="employee-sidebar-note">
            <span className="sidebar-note-icon">✦</span>
            <p>Keep growing. Every review is a step forward.</p>
          </div>
          <p className="employee-sidebar-footer">CRYSTAL PEOPLE LITE</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="employee-main">

        {/* Header */}
        <header className="employee-header">
          <div className="employee-heading">
            <p className="employee-breadcrumb">Workspace / Dashboard</p>
            <h1>My Performance</h1>
            <p>Track your monthly performance and manager feedback.</p>
          </div>

          <div className="employee-profile">
            <div className="employee-avatar">
              {employeeInitials}
            </div>

            <div className="employee-profile-info">
              <strong>{employeeName}</strong>
              <span>Employee</span>
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
              type="button"
            >
              <span>↪</span> Logout
            </button>
          </div>
        </header>

        {/* Welcome Section */}
        <section className="employee-welcome">
          <div>
            <span className="welcome-label">EMPLOYEE OVERVIEW</span>
            <h2>Welcome back, {employeeName.split(' ')[0]}!</h2>
            <p>Here is an overview of your performance journey.</p>
          </div>
          <div className="welcome-decoration">✦</div>
        </section>

        {/* Statistics */}
        <section className="employee-stats">

          <div className="employee-stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-purple">★</div>
              <span className="stat-caption">Overall</span>
            </div>
            <p>Average Performance</p>
            <h2>
              {loading ? '--' : averagePerformance}
              {!loading && averagePerformance !== '--' && (
                <span className="stat-unit"> / 5</span>
              )}
            </h2>
            <div className="stat-bottom-text">Across all monthly reviews</div>
          </div>

          <div className="employee-stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-blue">▤</div>
              <span className="stat-caption">History</span>
            </div>
            <p>Total Reviews</p>
            <h2>{loading ? '--' : reviews.length}</h2>
            <div className="stat-bottom-text">Reviews received so far</div>
          </div>

          <div className="employee-stat-card">
            <div className="stat-card-top">
              <div className="stat-icon stat-green">◷</div>
              <span className="stat-caption">Recent</span>
            </div>
            <p>Latest Review</p>
            <h2 className="latest-review-value">
              {loading
                ? '--'
                : latestReview
                  ? formatMonth(latestReview.review_month)
                  : '—'}
            </h2>
            <div className="stat-bottom-text">Most recent check-in</div>
          </div>

        </section>

        {/* Performance History */}
        <section className="employee-panel employee-history">
          <div className="employee-panel-heading">
            <div>
              <span className="panel-eyebrow">YOUR PROGRESS</span>
              <h3>Monthly Performance History</h3>
              <p>Your monthly ratings across all performance areas.</p>
            </div>
            <div className="panel-heading-icon">▤</div>
          </div>

          {loading ? (
            <div className="employee-state">
              <div className="employee-spinner"></div>
              <p>Loading your performance reviews...</p>
            </div>
          ) : errorMessage ? (
            <div className="employee-error">
              <div className="error-icon">!</div>
              <p>{errorMessage}</p>
              <button onClick={handleRetry} type="button">
                Try Again
              </button>
            </div>
          ) : reviews.length === 0 ? (
            <div className="employee-state">
              <div className="empty-state-icon">▤</div>
              <h4>No performance reviews yet</h4>
              <p>Your monthly reviews will appear here once your manager submits them.</p>
            </div>
          ) : (
            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>REVIEW MONTH</th>
                    <th>OUTPUT QUALITY</th>
                    <th>ATTENDANCE</th>
                    <th>TEAMWORK</th>
                    <th>AVERAGE SCORE</th>
                  </tr>
                </thead>

                <tbody>
                  {reviews.map(review => {
                    const average = getAverage(review);

                    return (
                      <tr key={review.id}>
                        <td className="review-month-cell">
                          {formatMonth(review.review_month)}
                        </td>
                        <td>
                          <span className="rating-value">
                            {review.output_quality}<span>/5</span>
                          </span>
                        </td>
                        <td>
                          <span className="rating-value">
                            {review.attendance}<span>/5</span>
                          </span>
                        </td>
                        <td>
                          <span className="rating-value">
                            {review.teamwork}<span>/5</span>
                          </span>
                        </td>
                        <td>
                          <span className="average-badge">
                            ★ {average}/5
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Manager Feedback */}
        <section className="employee-panel employee-feedback">
          <div className="employee-panel-heading">
            <div>
              <span className="panel-eyebrow">MANAGER COMMENTS</span>
              <h3>Manager Feedback</h3>
              <p>Feedback shared by your manager during monthly check-ins.</p>
            </div>
            <div className="panel-heading-icon feedback-heading-icon">✉</div>
          </div>

          {loading ? (
            <div className="employee-state compact-state">
              <div className="employee-spinner"></div>
              <p>Loading feedback...</p>
            </div>
          ) : errorMessage ? (
            <p className="empty-message">
              Feedback is unavailable right now. Please try again.
            </p>
          ) : reviews.length === 0 ? (
            <div className="employee-state compact-state">
              <div className="empty-state-icon">✉</div>
              <h4>No feedback available yet</h4>
              <p>Your manager's comments will appear here after a review.</p>
            </div>
          ) : (
            <div className="feedback-list">
              {reviews.map(review => (
                <article key={review.id} className="feedback-item">
                  <div className="feedback-item-top">
                    <div className="feedback-icon">✦</div>
                    <div>
                      <h4>{formatMonth(review.review_month)}</h4>
                      <span>Monthly performance feedback</span>
                    </div>
                  </div>

                  <p className="feedback-comment">
                    {review.comment || 'No additional comments provided.'}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="employee-footer">
          <span>© {new Date().getFullYear()} Crystal People Lite</span>
          <span>Monthly Performance Check-in</span>
        </footer>

      </main>
    </div>
  );
}

export default EmployeeDashboard;