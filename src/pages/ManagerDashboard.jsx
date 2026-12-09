
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../services/supabase";
import { generatePerformanceInsights } from "../services/aiService";
import "./ManagerDashboard.css";

const employees = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com" },
  { id: 2, name: "Priya Singh", email: "priya@gmail.com" },
  { id: 3, name: "Amit Kumar", email: "amit@gmail.com" },
  { id: 4, name: "Sneha Verma", email: "sneha@gmail.com" },
  { id: 5, name: "Rohit Das", email: "rohit@gmail.com" },
  { id: 6, name: "Anjali Gupta", email: "anjali@gmail.com" },
  { id: 7, name: "Vikash Kumar", email: "vikash@gmail.com" },
  { id: 8, name: "Neha Sharma", email: "neha@gmail.com" },
  { id: 9, name: "Arjun Patel", email: "arjun@gmail.com" },
  { id: 10, name: "Pooja Singh", email: "pooja@gmail.com" },
  { id: 11, name: "Karan Mehta", email: "karan@gmail.com" },
  { id: 12, name: "Simran Kaur", email: "simran@gmail.com" },
  { id: 13, name: "Aditya Roy", email: "aditya@gmail.com" },
  { id: 14, name: "Riya Das", email: "riya@gmail.com" },
  { id: 15, name: "Manish Yadav", email: "manish@gmail.com" },
  { id: 16, name: "Kavita Rao", email: "kavita@gmail.com" },
  { id: 17, name: "Sahil Khan", email: "sahil@gmail.com" },
  { id: 18, name: "Meera Joshi", email: "meera@gmail.com" },
  { id: 19, name: "Varun Shah", email: "varun@gmail.com" },
  { id: 20, name: "Divya Nair", email: "divya@gmail.com" },
];

const initialFormData = () => ({
  month: new Date().toISOString().slice(0, 7),
  quality: 3,
  attendance: 3,
  teamwork: 3,
  comment: "",
});

function ManagerDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState(initialFormData);

  // AI states
  const [aiInsights, setAiInsights] = useState("");
  const [aiEmployeeName, setAiEmployeeName] = useState("");
  const [aiEmployeeScores, setAiEmployeeScores] = useState(null);
  const [aiLoadingEmployeeId, setAiLoadingEmployeeId] = useState(null);
  const [aiError, setAiError] = useState("");

  const aiSectionRef = useRef(null);
  const aiRequestId = useRef(0);

  const currentMonth = new Date().toISOString().slice(0, 7);

  // Fetch reviews
  const fetchReviews = async (showLoader = true) => {
    if (showLoader) setLoading(true);

    setErrorMessage("");

    try {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const formattedReviews = (data || []).map((review) => ({
        id: review.id,
        employeeId: review.employee_id,
        employeeName: review.employee_name,
        month: review.review_month,
        quality: review.output_quality,
        attendance: review.attendance,
        teamwork: review.teamwork,
        comment: review.comment,
        timestamp: review.created_at,
      }));

      setReviews(formattedReviews);
      return true;
    } catch (error) {
      console.error("Error fetching reviews:", error.message);
      setErrorMessage("Unable to load reviews. Please try again.");
      return false;
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // Scroll to AI report
  useEffect(() => {
    if (aiLoadingEmployeeId !== null || aiInsights || aiError) {
      aiSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [aiLoadingEmployeeId, aiInsights, aiError]);

  // Statistics
  const completedReviews = employees.filter((employee) =>
    reviews.some(
      (review) =>
        review.employeeId === employee.id &&
        review.month === currentMonth
    )
  ).length;

  const pendingReviews = employees.length - completedReviews;

  // Find existing review
  const findExistingReview = (employeeId, month) =>
    reviews.find(
      (review) =>
        review.employeeId === employeeId &&
        review.month === month
    );

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setErrorMessage("");
    setSuccessMessage("");

    if (name === "month" && selectedEmployee) {
      const existingReview = findExistingReview(
        selectedEmployee.id,
        value
      );

      setFormData(
        existingReview
          ? {
              month: value,
              quality: existingReview.quality,
              attendance: existingReview.attendance,
              teamwork: existingReview.teamwork,
              comment: existingReview.comment,
            }
          : {
              month: value,
              quality: 3,
              attendance: 3,
              teamwork: 3,
              comment: "",
            }
      );

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open review modal
  const handleReview = (employee) => {
    const existingReview = findExistingReview(
      employee.id,
      currentMonth
    );

    setSelectedEmployee(employee);
    setErrorMessage("");
    setSuccessMessage("");

    setFormData(
      existingReview
        ? {
            month: existingReview.month,
            quality: existingReview.quality,
            attendance: existingReview.attendance,
            teamwork: existingReview.teamwork,
            comment: existingReview.comment,
          }
        : initialFormData()
    );
  };

  const isUpdating = selectedEmployee
    ? Boolean(
        findExistingReview(selectedEmployee.id, formData.month)
      )
    : false;

  // Submit review
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting || !selectedEmployee) return;

    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    const updatingReview = isUpdating;

    try {
      const newReview = {
        employee_id: selectedEmployee.id,
        employee_name: selectedEmployee.name,
        review_month: formData.month,
        output_quality: Number(formData.quality),
        attendance: Number(formData.attendance),
        teamwork: Number(formData.teamwork),
        comment: formData.comment.trim(),
      };

      const { error } = await supabase
        .from("reviews")
        .upsert(newReview, {
          onConflict: "employee_id,review_month",
        });

      if (error) throw error;

      const refreshed = await fetchReviews(false);

      if (!refreshed) {
        setErrorMessage(
          "Review saved, but the dashboard could not refresh. Please reload."
        );
        setSelectedEmployee(null);
        return;
      }

      setSelectedEmployee(null);
      setFormData(initialFormData());

      setSuccessMessage(
        updatingReview
          ? "Performance review updated successfully!"
          : "Performance review submitted successfully!"
      );
    } catch (error) {
      console.error("Error saving review:", error.message);
      setErrorMessage("Failed to save review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Generate AI insights
  const handleGenerateInsights = async (employee) => {
    const employeeReviews = reviews
      .filter((review) => review.employeeId === employee.id)
      .sort((a, b) => b.month.localeCompare(a.month))
      .slice(0, 3);

    if (employeeReviews.length === 0) {
      setAiEmployeeName(employee.name);
      setAiInsights("");
      setAiEmployeeScores(null);
      setAiError("No performance reviews available for this employee.");
      return;
    }

    const requestId = ++aiRequestId.current;

    setAiEmployeeName(employee.name);
    setAiInsights("");
    setAiError("");
    setAiLoadingEmployeeId(employee.id);

    const average = (key) =>
      employeeReviews.reduce(
        (total, review) => total + review[key],
        0
      ) / employeeReviews.length;

    setAiEmployeeScores({
      quality: average("quality"),
      attendance: average("attendance"),
      teamwork: average("teamwork"),
      overall:
        (average("quality") +
          average("attendance") +
          average("teamwork")) / 3,
      reviewCount: employeeReviews.length,
    });

    try {
      const formattedReviews = employeeReviews.map((review) => ({
        review_month: review.month,
        output_quality: review.quality,
        attendance: review.attendance,
        teamwork: review.teamwork,
        comment: review.comment,
      }));

      const result = await generatePerformanceInsights(
        employee.name,
        formattedReviews
      );

      if (requestId === aiRequestId.current) {
        setAiInsights(result);
      }
    } catch (error) {
      console.error("AI Insights Error:", error);

      if (requestId === aiRequestId.current) {
        setAiError(
          error.message ||
            "Unable to generate AI insights. Please try again."
        );
      }
    } finally {
      if (requestId === aiRequestId.current) {
        setAiLoadingEmployeeId(null);
      }
    }
  };

  // Close AI report
  const handleCloseInsights = () => {
    aiRequestId.current += 1;
    setAiInsights("");
    setAiError("");
    setAiEmployeeName("");
    setAiEmployeeScores(null);
    setAiLoadingEmployeeId(null);
  };

  // Close review modal
  const handleClose = () => {
    if (submitting) return;

    setSelectedEmployee(null);
    setErrorMessage("");
  };

  // Logout
  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  // Performance bar
  const renderPerformanceBar = (label, score) => {
    const percentage = (score / 5) * 100;

    return (
      <div className="performance-bar-item" key={label}>
        <div className="performance-bar-label">
          <span>{label}</span>
          <strong>{score.toFixed(1)} / 5</strong>
        </div>

        <div
          className="performance-bar-track"
          role="progressbar"
          aria-label={label}
          aria-valuenow={Number(score.toFixed(1))}
          aria-valuemin="0"
          aria-valuemax="5"
        >
          <div
            className="performance-bar-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="manager-layout">
      <aside className="manager-sidebar">
        <div className="manager-brand">
          <div className="manager-brand-icon">C</div>
          <div className="manager-logo">
            Crystal <span>People</span>
          </div>
        </div>

        <div className="sidebar-caption">WORKSPACE</div>

        <nav className="manager-nav">
          <a href="/manager" className="active">
            <span className="nav-icon">▦</span>
            Dashboard
          </a>
          <a href="#team-members">
            <span className="nav-icon">♙</span>
            Team Members
          </a>
          <a href="#performance-insights">
            <span className="nav-icon">↗</span>
            Performance Insights
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-bottom-icon">✦</div>
          <div>
            <strong>People Lite</strong>
            <span>Performance Workspace</span>
          </div>
        </div>
      </aside>

      <main className="manager-main">
        <header className="manager-header">
          <div className="header-title">
            <span className="page-eyebrow">OVERVIEW</span>
            <h1>Manager Dashboard</h1>
            <p>Monitor your team's monthly performance and progress.</p>
          </div>

          <div className="manager-profile">
            <div className="manager-avatar">M</div>
            <div className="manager-profile-details">
              <strong>Manager</strong>
              <span>Administrator</span>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <span>↗</span> Logout
            </button>
          </div>
        </header>

        {successMessage && (
          <div className="dashboard-success">
            <span>✓</span>
            {successMessage}
          </div>
        )}

        {errorMessage && !selectedEmployee && (
          <div className="dashboard-error">
            <span>{errorMessage}</span>
            <button onClick={() => fetchReviews()}>Try again</button>
          </div>
        )}

        <section className="manager-welcome">
          <div>
            <span className="welcome-label">TEAM PERFORMANCE</span>
            <h2>Good work starts with great people.</h2>
            <p>
              Keep track of monthly check-ins and support your team’s growth.
            </p>
          </div>
          <div className="welcome-decoration">✦</div>
        </section>

        <section className="manager-stats">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Employees</span>
              <div className="stat-icon purple">♙</div>
            </div>
            <h2>{employees.length}</h2>
            <p className="stat-footnote">Team members</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Reviews Completed</span>
              <div className="stat-icon green">✓</div>
            </div>
            <h2>{completedReviews}</h2>
            <p className="stat-footnote">This month</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending Reviews</span>
              <div className="stat-icon orange">◷</div>
            </div>
            <h2>{pendingReviews}</h2>
            <p className="stat-footnote">Awaiting check-in</p>
          </div>
        </section>

        <section className="employee-section" id="team-members">
          <div className="employee-section-header">
            <div>
              <span className="section-eyebrow">YOUR PEOPLE</span>
              <h3>Team Members</h3>
              <p>Manage monthly reviews and view employee performance.</p>
            </div>

            <span className="employee-count">
              {employees.length} Members
            </span>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              <span className="loading-spinner" />
              Loading employee reviews...
            </div>
          ) : (
            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Email Address</th>
                    <th>Review Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((employee) => {
                    const isReviewed = reviews.some(
                      (review) =>
                        review.employeeId === employee.id &&
                        review.month === currentMonth
                    );

                    const hasReviews = reviews.some(
                      (review) => review.employeeId === employee.id
                    );

                    const isAiLoading =
                      aiLoadingEmployeeId === employee.id;

                    return (
                      <tr key={employee.id}>
                        <td>
                          <div className="employee-identity">
                            <div className="employee-avatar">
                              {employee.name.charAt(0)}
                            </div>
                            <strong>{employee.name}</strong>
                          </div>
                        </td>

                        <td className="employee-email">
                          {employee.email}
                        </td>

                        <td>
                          <span
                            className={`employee-status ${
                              isReviewed ? "reviewed" : "pending"
                            }`}
                          >
                            <span className="status-dot" />
                            {isReviewed ? "Reviewed" : "Pending"}
                          </span>
                        </td>

                        <td className="employee-actions">
                          <button
                            className="review-btn"
                            onClick={() => handleReview(employee)}
                          >
                            {isReviewed ? "Update Review" : "Add Review"}
                          </button>

                          <button
                            className={`ai-insights-btn ${
                              isAiLoading ? "is-loading" : ""
                            }`}
                            onClick={() => handleGenerateInsights(employee)}
                            disabled={!hasReviews || isAiLoading}
                          >
                            {isAiLoading ? (
                              <>
                                <span className="ai-button-spinner" />
                                Analyzing
                              </>
                            ) : (
                              <>
                                <span className="gemini-sparkle">✦</span>
                                AI Insights
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {(aiInsights || aiError || aiLoadingEmployeeId !== null) && (
          <section
            className="ai-insights-section"
            id="performance-insights"
            ref={aiSectionRef}
          >
            <div className="ai-insights-top">
              <div className="ai-heading">
                <div className="ai-icon">✦</div>
                <div>
                  <span className="ai-label">GEMINI POWERED ANALYSIS</span>
                  <h3>Performance Insights</h3>
                  <p>Understand performance. Discover growth opportunities.</p>
                </div>
              </div>

              <button
                className="ai-close-btn"
                onClick={handleCloseInsights}
                aria-label="Close AI insights"
              >
                ✕
              </button>
            </div>

            <div className="ai-employee-info">
              <div className="ai-avatar">
                {aiEmployeeName.charAt(0)}
              </div>
              <div>
                <strong>{aiEmployeeName}</strong>
                <p>Employee Performance Report</p>
              </div>
              <span className="ai-report-badge">✦ AI Report</span>
            </div>

            {aiLoadingEmployeeId !== null && (
              <div className="ai-loading-box">
                <div className="ai-loader" />
                <div>
                  <strong>Analyzing performance...</strong>
                  <p>Gemini AI is reviewing the latest monthly reviews.</p>
                </div>
              </div>
            )}

            {aiError && (
              <div className="ai-error-box">
                <span>⚠</span>
                <p>{aiError}</p>
              </div>
            )}

            {aiEmployeeScores && (
              <div className="ai-performance-card">
                <div className="ai-performance-heading">
                  <div>
                    <span className="ai-section-label">
                      PERFORMANCE OVERVIEW
                    </span>
                    <h4>Score Breakdown</h4>
                    <p>
                      Average from the latest {aiEmployeeScores.reviewCount}{" "}
                      {aiEmployeeScores.reviewCount === 1
                        ? "review"
                        : "reviews"}
                    </p>
                  </div>

                  <div className="overall-score">
                    <strong>{aiEmployeeScores.overall.toFixed(1)}</strong>
                    <span>/ 5</span>
                    <small>Overall</small>
                  </div>
                </div>

                <div className="performance-bars">
                  {renderPerformanceBar(
                    "Output Quality",
                    aiEmployeeScores.quality
                  )}
                  {renderPerformanceBar(
                    "Attendance",
                    aiEmployeeScores.attendance
                  )}
                  {renderPerformanceBar(
                    "Teamwork",
                    aiEmployeeScores.teamwork
                  )}
                  {renderPerformanceBar(
                    "Overall Performance",
                    aiEmployeeScores.overall
                  )}
                </div>
              </div>
            )}

            {aiInsights && (
              <div className="ai-result-box">
                <div className="ai-result-heading">
                  <span>✦</span>
                  AI Analysis & Recommendations
                </div>
                <div className="ai-insights-content">{aiInsights}</div>
                <div className="ai-disclaimer">
                  AI-generated suggestions based on available performance
                  reviews. Use manager judgment for final decisions.
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {selectedEmployee && (
        <div className="review-overlay" onMouseDown={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}>
          <div className="review-modal">
            <div className="review-modal-header">
              <div>
                <span className="section-eyebrow">MONTHLY CHECK-IN</span>
                <h2>
                  {isUpdating ? "Update Review" : "Add Performance Review"}
                </h2>
                <p>{selectedEmployee.name}</p>
              </div>

              <button
                className="close-btn"
                onClick={handleClose}
                disabled={submitting}
                aria-label="Close review form"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="review-form">
              <div className="form-group">
                <label>Review Month</label>
                <input
                  type="month"
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="form-group">
                <label>Output Quality (1–5)</label>
                <select
                  name="quality"
                  value={formData.quality}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {[1, 2, 3, 4, 5].map((score) => (
                    <option key={score} value={score}>{score}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Attendance (1–5)</label>
                <select
                  name="attendance"
                  value={formData.attendance}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {[1, 2, 3, 4, 5].map((score) => (
                    <option key={score} value={score}>{score}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Teamwork (1–5)</label>
                <select
                  name="teamwork"
                  value={formData.teamwork}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {[1, 2, 3, 4, 5].map((score) => (
                    <option key={score} value={score}>{score}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Manager Feedback</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleChange}
                  placeholder="Write your performance feedback..."
                  rows="4"
                  required
                  disabled={submitting}
                />
              </div>

              {errorMessage && (
                <p className="form-error">{errorMessage}</p>
              )}

              <div className="review-form-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleClose}
                  disabled={submitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="review-submit-btn"
                  disabled={submitting}
                >
                  {submitting
                    ? "Submitting..."
                    : isUpdating
                      ? "Update Review"
                      : "Submit Review"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManagerDashboard;
