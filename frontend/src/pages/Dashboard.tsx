export default function DashboardPage() {
  return (
    <>
      <h1 className="greeting" style={{ animation: 'fadeUp .4s ease both' }}>Welcome, Inspector</h1>
      <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '24px', fontWeight: 500 }}>Tuesday, 25 Feb 2026</p>

      {/* Stats Grid */}
      <div className="stat-grid animate-in">
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--orange)' }}>7</div>
          <div className="stat-label">Pending Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--primary)' }}>3</div>
          <div className="stat-label">Surveys Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--green)' }}>12</div>
          <div className="stat-label">Certs Issued</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--red)' }}>2</div>
          <div className="stat-label">Overdue Alerts</div>
        </div>
      </div>

      {/* Survey Alerts */}
      <div className="card-header">Upcoming Survey Alerts</div>
      <div className="card animate-in">
        <div className="list-item">
          <div className="list-dot" style={{ background: 'var(--red)', boxShadow: '0 0 6px var(--red)' }}></div>
          <div className="list-body">
            <div className="list-title">PANAYIOTA</div>
            <div className="list-sub">Annual Survey Due in 15 days</div>
          </div>
          <svg className="chevron" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="list-item">
          <div className="list-dot" style={{ background: 'var(--orange)', boxShadow: '0 0 6px var(--orange)' }}></div>
          <div className="list-body">
            <div className="list-title">SEA BREEZE II</div>
            <div className="list-sub">Hull Inspection Due in 30 days</div>
          </div>
          <svg className="chevron" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="list-item">
          <div className="list-dot" style={{ background: 'var(--orange)', boxShadow: '0 0 6px var(--orange)' }}></div>
          <div className="list-body">
            <div className="list-title">NEPTUNE STAR</div>
            <div className="list-sub">LSA Certificate Renewal — 45 days</div>
          </div>
          <svg className="chevron" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="list-item">
          <div className="list-dot" style={{ background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }}></div>
          <div className="list-body">
            <div className="list-title">CORAL DAWN</div>
            <div className="list-sub">FFA Inspection Cleared — No Action</div>
          </div>
          <svg className="chevron" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      </div>
    </>
  );
}
