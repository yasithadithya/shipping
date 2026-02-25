'use client';

import Toggle from '@/components/Toggle';

export default function RequestsPage() {
    const handleUploadClick = () => {
        const inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = '.zip';
        inp.click();
    };

    return (
        <>
            <h2 className="section-header">New Customer Request</h2>
            <p style={{ fontSize: '14px', color: 'var(--secondary)', marginBottom: '20px' }}>
                Complete the fields below to generate a new Schedule 2 form.
            </p>

            <div className="card animate-in">
                <label className="form-label">Vessel Name</label>
                <input className="form-input" type="text" placeholder="e.g. PANAYIOTA" />

                <label className="form-label">Registration Number</label>
                <input className="form-input" type="text" placeholder="e.g. REG-2026-0051" />

                <label className="form-label">Owner Details</label>
                <textarea className="form-input form-textarea" placeholder="Full name, address, contact number…"></textarea>

                <label className="form-label">Supporting Documents</label>
                <div className="upload-area" onClick={handleUploadClick}>
                    <div className="upload-icon">📎</div>
                    <div className="upload-text">Drag &amp; drop or <span>browse</span></div>
                    <div className="upload-text" style={{ marginTop: '4px', fontSize: '12px' }}>Accepts .zip files up to 25 MB</div>
                </div>

                <Toggle label="Notify Authorities via Email" checked={true} />
            </div>

            <button className="btn-primary">Generate &amp; Populate Schedule 2</button>
        </>
    );
}
