import { useParams } from 'react-router-dom';

export default function GenericModulePage() {
    const { module, submodule } = useParams();

    const formatName = (name: string | undefined) => {
        if (!name) return '';
        return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const displayTitle = submodule ? `${formatName(module)} / ${formatName(submodule)}` : formatName(module);

    return (
        <div className="animate-in">
            <h2 className="section-header" style={{ marginBottom: '8px' }}>{displayTitle}</h2>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '24px' }}>
                This is a dynamically generated page for the {displayTitle} module.
            </p>

            <div className="card" style={{ padding: '60px 40px', textAlign: 'center', borderStyle: 'dashed', borderWidth: '2px', background: 'transparent' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.5 }}>🚧</div>
                <h3 style={{ fontSize: '18px', color: 'var(--text)', marginBottom: '8px' }}>Module Under Construction</h3>
                <p style={{ color: 'var(--muted)', maxWidth: '400px', margin: '0 auto', lineHeight: '1.5' }}>
                    The features and interfaces for this module are currently being developed. Please check back later.
                </p>
            </div>
        </div>
    );
}
