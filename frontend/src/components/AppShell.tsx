import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import s from './AppShell.module.css';

const defaultIcon = (
    <svg viewBox="0 0 26 26" fill="none">
        <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="15" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="4" y="15" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="15" y="15" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
);

const iconMap: Record<string, React.ReactNode> = {
    'dashboard': (
        <svg viewBox="0 0 26 26" fill="none">
            <path d="M4 12.5L13 4l9 8.5V22a1 1 0 01-1 1H5a1 1 0 01-1-1V12.5z" stroke="currentColor" strokeWidth="1.8" fill="none" />
            <rect x="10" y="16" width="6" height="7" rx=".5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    ),
    'reporting': (
        <svg viewBox="0 0 26 26" fill="none">
            <rect x="4" y="3" width="18" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M9 9h8M9 13h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="19" cy="19" r="5" fill="currentColor" stroke="none" opacity=".2" />
            <path d="M19 17v4M17 19h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    ),
    'hr': (
        <svg viewBox="0 0 26 26" fill="none">
            <circle cx="13" cy="10" r="4" stroke="currentColor" strokeWidth="1.8" />
            <path d="M5 22c0-4 3.5-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    ),
    'admin': (
        <svg viewBox="0 0 26 26" fill="none">
            <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    ),
    'finance': (
        <svg viewBox="0 0 26 26" fill="none">
            <path d="M12 4v18M8 8h6a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    )
};

const formatName = (name: string) => {
    return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

export default function AppShell({ children }: { children: React.ReactNode }) {
    const { pathname } = useLocation();
    const { user, logout, modules } = useAuth();

    const displayName = user?.username || 'User';
    const displayRole = typeof user?.role === 'object' && user.role
        ? user.role.roleName
        : (user?.role as unknown as string) || 'User';
    const displayInitials = user?.initials || 'U';

    const hasAccess = (moduleName: string) => {
        if (!user || !user.role || typeof user.role !== 'object') return false;
        if (user.role.roleName.toLowerCase() === 'admin') return true;
        if (moduleName === 'Dashboard') return true;
        
        const rolePerms = user.role.permissions || [];
        // Map moduleName to actual module ID from `modules` list
        const mod = modules.find(m => m.name.toLowerCase() === moduleName.toLowerCase());
        if (!mod) return false;
        
        const perm = rolePerms.find((p: any) => p.module === mod._id || (p.module && p.module._id === mod._id));
        return !!(perm && perm.actions && perm.actions.includes('read'));
    };

    // Dynamically build tabs from modules DB
    const buildSidebar = () => {
        const dynamicTabs = [
            {
                label: 'Dashboard',
                href: '/',
                icon: iconMap['dashboard'],
            }
        ];

        // Top level modules
        const topModules = modules.filter(m => !m.parentId);
        
        for (const mod of topModules) {
            if (hasAccess(mod.name)) {
                const modNameLower = mod.name.toLowerCase().replace(/\s+/g, '-');
                dynamicTabs.push({
                    label: mod.name,
                    href: `/${modNameLower}`,
                    icon: iconMap[modNameLower] || defaultIcon,
                });

                // Add Sub-modules
                const subModules = modules.filter(m => {
                    const parentId = m.parentId && typeof m.parentId === 'object' ? (m.parentId as any)._id : m.parentId;
                    return parentId === mod._id;
                });

                for (const sub of subModules) {
                    if (hasAccess(sub.name)) {
                        dynamicTabs.push({
                            label: sub.name,
                            href: `/${modNameLower}/${sub.name.toLowerCase().replace(/\s+/g, '-')}`,
                            icon: <span style={{ marginLeft: '12px', fontSize: '10px' }}>↳</span>,
                        });
                    }
                }

                // Append static Admin routes if this is Admin module
                if (mod.name.toLowerCase() === 'admin' && user?.role && (user.role as any).roleName?.toLowerCase() === 'admin') {
                    dynamicTabs.push(
                        { label: 'User Management', href: '/users', icon: <span style={{ marginLeft: '12px', fontSize: '10px' }}>↳</span> },
                        { label: 'Role Management', href: '/roles', icon: <span style={{ marginLeft: '12px', fontSize: '10px' }}>↳</span> },
                        { label: 'Module Management', href: '/modules', icon: <span style={{ marginLeft: '12px', fontSize: '10px' }}>↳</span> }
                    );
                }
            }
        }

        return dynamicTabs;
    };

    const visibleTabs = buildSidebar();

    const currentTitle = pathname === '/' ? 'Dashboard' : formatName(pathname.split('/').pop() || '');

    return (
        <div className={s.shell}>
            {/* ===== SIDEBAR (visible on desktop) ===== */}
            <aside className={s.sidebar}>
                <div className={s.sidebarBrand}>
                    <div className={s.sidebarTitle}>Shipping</div>
                    <div className={s.sidebarSub}>Shipping Management System</div>
                </div>

                <nav className={s.sidebarNav}>
                    {visibleTabs.map((tab) => (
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
                    <div className={s.headerTitle}>{currentTitle}</div>
                    <div className={s.headerSub}>Shipping Management System</div>
                </header>

                {/* Page Content */}
                <main className={s.content}>
                    {children}
                </main>
            </div>

            {/* ===== BOTTOM TAB BAR (visible on mobile) ===== */}
            <nav className={s.tabBar}>
                {visibleTabs.map((tab) => (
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
