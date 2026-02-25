export default function CertificatesPage() {
    return (
        <>
            {/* Success State */}
            <div className="cert-success animate-in">
                <div className="cert-icon">
                    <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
                        <path d="M14 8h20a2 2 0 012 2v28a2 2 0 01-2 2H14a2 2 0 01-2-2V10a2 2 0 012-2z" fill="rgba(255,255,255,.25)" />
                        <path d="M18 18h12M18 24h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                        <circle cx="32" cy="34" r="7" fill="#fff" />
                        <path d="M29 34l2 2 4-4" stroke="#34C759" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <div className="cert-title">Certificate Ready</div>
                <div className="cert-sub">Small Craft Code Certificate</div>
                <div className="cert-badge">✓ APPROVED</div>
            </div>

            {/* Certificate Details */}
            <div className="card animate-in">
                <div className="cert-detail">
                    <span className="cert-detail-label">Vessel</span>
                    <span className="cert-detail-value">PANAYIOTA</span>
                </div>
                <div className="cert-detail">
                    <span className="cert-detail-label">Registration</span>
                    <span className="cert-detail-value">REG-2026-0051</span>
                </div>
                <div className="cert-detail">
                    <span className="cert-detail-label">Owner</span>
                    <span className="cert-detail-value">John Marinos</span>
                </div>
                <div className="cert-detail">
                    <span className="cert-detail-label">Issue Date</span>
                    <span className="cert-detail-value">25 Feb 2026</span>
                </div>
                <div className="cert-detail">
                    <span className="cert-detail-label">Expiry Date</span>
                    <span className="cert-detail-value">25 Feb 2027</span>
                </div>
                <div className="cert-detail">
                    <span className="cert-detail-label">Status</span>
                    <span className="cert-detail-value" style={{ color: 'var(--green)' }}>Valid</span>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="cert-buttons">
                <button className="btn-primary">Generate PDF Certificate</button>
                <button className="btn-secondary">Email Record to Owner &amp; CC Officers</button>
            </div>
        </>
    );
}
