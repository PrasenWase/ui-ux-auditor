import React from "react";
import "./Report.css";

function Report({ report }) {
  if (!report) return null;

  const { title, review } = report;

  return (
    <div className="report-container">
      <div className="score-card">
        <img
          src={report.screenshot}
          alt="Website Screenshot"
          className="website-image"
        />

        <h2>{title}</h2>

        <div className="score-circle">
          <span>{review.score}</span>
          <small>/10</small>
        </div>
      </div>

      <div className="card">
        <h3>🎨 UI Design</h3>
        <p>{review.ui}</p>
      </div>

      <div className="card">
        <h3>👤 UX</h3>
        <p>{review.ux}</p>
      </div>

      <div className="card">
        <h3>♿ Accessibility</h3>
        <p>{review.accessibility}</p>
      </div>

      <div className="card">
        <h3>🔍 SEO</h3>
        <p>{review.seo}</p>
      </div>

      <div className="card">
        <h3>⚡ Performance</h3>
        <p>{review.performance}</p>
      </div>

      <div className="card issue-card">
        <h3>❌ Issues</h3>

        {review.issues.map((issue, index) => (
          <div className="issue-item" key={index}>
            {issue}
          </div>
        ))}
      </div>

      <div className="card suggestion-card">
        <h3>💡 Suggestions</h3>

        {review.suggestions.map((item, index) => (
          <div className="suggestion-item" key={index}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Report;