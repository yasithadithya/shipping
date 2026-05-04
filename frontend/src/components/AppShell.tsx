import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import s from './AppShell.module.css';

const tabs = [
    {
        label: 'Dashboard',
        href: '/',
        icon: (
            <svg viewBox="0 0 26 26" fill="none">
                <path d="M4 12.5L13 4l9 8.5V22a1 1 0 01-1 1H5a1 1 0 01-1-1V12.5z" stroke="currentColor" strokeWidth="1.8" fill="none" />
                <rect x="10" y="16" width="6" height="7" rx=".5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        ),
    },
    {
        label: 'Requests',
        href: '/requests',
        icon: (
            <svg viewBox="0 0 26 26" fill="none">
                <rect x="4" y="3" width="18" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M9 9h8M9 13h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle cx="19" cy="19" r="5" fill="currentColor" stroke="none" opacity=".2" />
                <path d="M19 17v4M17 19h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        label: 'Surveys',
        href: '/surveys',
        icon: (
            <svg viewBox="0 0 26 26" fill="none">
                <rect x="4" y="4" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
                <path d="M9 10l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 17h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        label: 'Certificates',
        href: '/certificates',
        icon: (
            <svg viewBox="0 0 26 26" fill="none">
                <path d="M7 3h12a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="13" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M10.5 15l-1 5 3.5-2 3.5 2-1-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
    },
    {
        label: 'Users',
        href: '/users',
        icon: (
            <svg viewBox="0 0 26 26" fill="none">
                <circle cx="13" cy="10" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M5 22c0-4 3.5-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        ),
    },
];

const titles: Record<string, string> = {
    '/': 'Dashboard',
    '/requests': 'New Request',
    '/surveys': 'Survey Entry',
    '/certificates': 'Certificate Issuance',
    '/users': 'User Management',
};

export default function AppShell({ children }: { children: React.ReactNode }) {
    const { pathname } = useLocation();
    const { user, logout } = useAuth();

    const displayName = user?.username || 'User';
    const displayRole = typeof user?.role === 'object' && user.role
        ? user.role.roleName
        : (user?.role as unknown as string) || 'User';
    const displayInitials = user?.initials || 'U';

    return (
        <div className={s.shell}>
            {/* ===== SIDEBAR (visible on desktop) ===== */}
            <aside className={s.sidebar}>
                <div className={s.sidebarBrand}>
                    <div className={s.sidebarTitle}>Shipping</div>
                    <div className={s.sidebarSub}>Shipping Management System</div>
                </div>

                <nav className={s.sidebarNav}>
                    {tabs.map((tab) => (
                        <Link
                            key={tab.href}
                            to={tab.href}
                            className={`${s.sidebarTab} ${pathname === tab.href ? s.sidebarTabActive : ''}`}
                        >
                            {tab.icon}
                            {tab.label}
                        </Link>
                    ))}
                </nav>

                <div className={s.sidebarFooter}>
                    <div className={s.sidebarUser}>
                        <div className={s.sidebarAvatar}>{displayInitials}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div className={s.sidebarUserName}>{displayName}</div>
                            <div className={s.sidebarUserRole}>{displayRole}</div>
                        </div>
                        <button className={s.logoutBtn} onClick={logout} title="Sign out">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M6 15H4a1 1 0 01-1-1V4a1 1 0 011-1h2M12 12l3-3-3-3M7 9h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            </aside>

            {/* ===== MAIN CONTENT ===== */}
            <div className={s.main}>
                {/* Top Header */}
                <header className={s.header}>
                    <div className={s.headerTitle}>{titles[pathname] || 'Shipping'}</div>
                    <div className={s.headerSub}>Shipping Management System</div>
                </header>

                {/* Page Content */}
                <main className={s.content}>
                    {children}
                </main>
            </div>

            {/* ===== BOTTOM TAB BAR (visible on mobile) ===== */}
            <nav className={s.tabBar}>
                {tabs.map((tab) => (
                    <Link
                        key={tab.href}
                        to={tab.href}
                        className={`${s.tab} ${pathname === tab.href ? s.tabActive : ''}`}
                    >
                        {tab.icon}
                        <span className={s.tabLabel}>{tab.label}</span>
                    </Link>
                ))}
            </nav>
        </div>
    );
}
