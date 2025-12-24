
import React from 'react';
import { Calendar, DollarSign, Activity, Users, Download, ExternalLink } from 'lucide-react';
import './Reports.css';

const Reports = () => {
  const reportCards = [
    { title: 'Daily Appointment Report', icon: <Calendar />, description: 'Summary of all scheduled sessions for the day.' },
    { title: 'Monthly Financial Audit', icon: <DollarSign />, description: 'Detailed breakdown of income and expenses.' },
    { title: 'Treatment Analytics', icon: <Activity />, description: 'Which dental services are most popular this month.' },
    { title: 'Patient Demographics', icon: <Users />, description: 'Insights into your patient base age and location.' },
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div>
          <h1>Analytics & Reports</h1>
          <p className="page-subtitle">Track clinic performance and generate detailed summaries.</p>
        </div>
        <button className="btn-primary">
          <Download size={18} /> Export Data
        </button>
      </div>

      <div className="reports-grid">
        {reportCards.map((card, i) => (
          <div key={i} className="report-card">
            <div className="report-icon-wrapper">{card.icon}</div>
            <div className="report-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button className="report-action">
                View Report <ExternalLink size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="stats-sections-grid">
        <div className="section-card">
          <h2>Weekly Appointment Trends</h2>
          <div className="chart-area">
            <div className="bar-chart-container">
              {[65, 85, 45, 95, 75, 60, 50].map((h, i) => (
                <div key={i} className="chart-bar-group">
                  <div className="chart-bar" style={{ height: `${h}%` }}>
                    <span className="bar-value">{h}</span>
                  </div>
                  <span className="bar-label">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="section-card">
          <h2>Patient Satisfaction</h2>
          <div className="satisfaction-meter">
            <div className="meter-circle">
              <div className="meter-inner">
                <span className="meter-value">94%</span>
                <span className="meter-text">Positive</span>
              </div>
            </div>
            <div className="meter-details">
              <div className="detail-item">
                <span>Excellent</span>
                <div className="progress-bg"><div className="progress-fill" style={{width: '75%'}}></div></div>
              </div>
              <div className="detail-item">
                <span>Good</span>
                <div className="progress-bg"><div className="progress-fill" style={{width: '19%'}}></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
