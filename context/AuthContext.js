'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = [
    { id: 1, name: 'John Doe', email: 'john@uqms.gov', role: 'Senior Inspector', status: 'active', initials: 'JD' },
    { id: 2, name: 'Sarah Chen', email: 'sarah@uqms.gov', role: 'Inspector', status: 'active', initials: 'SC' },
    { id: 3, name: 'Mike Patel', email: 'mike@uqms.gov', role: 'Surveyor', status: 'active', initials: 'MP' },
    { id: 4, name: 'Lisa Wong', email: 'lisa@uqms.gov', role: 'Admin', status: 'active', initials: 'LW' },
    { id: 5, name: 'David Brown', email: 'david@uqms.gov', role: 'Inspector', status: 'inactive', initials: 'DB' },
];

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [users, setUsers] = useState(MOCK_USERS);

    const login = useCallback((email, password) => {
        // Mock login — accept any password, find user by email
        const found = MOCK_USERS.find(u => u.email === email);
        if (found) {
            setUser(found);
            return { success: true };
        }
        // Also accept the demo credentials
        if (email === 'admin@uqms.gov' || email === 'demo@uqms.gov') {
            const demoUser = { id: 0, name: 'Admin User', email, role: 'Administrator', status: 'active', initials: 'AU' };
            setUser(demoUser);
            return { success: true };
        }
        return { success: false, error: 'Invalid credentials. Try john@uqms.gov' };
    }, []);

    const logout = useCallback(() => {
        setUser(null);
    }, []);

    const addUser = useCallback((newUser) => {
        setUsers(prev => [...prev, {
            ...newUser,
            id: Date.now(),
            initials: newUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
        }]);
    }, []);

    const updateUser = useCallback((id, updates) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
    }, []);

    const deleteUser = useCallback((id) => {
        setUsers(prev => prev.filter(u => u.id !== id));
    }, []);

    return (
        <AuthContext.Provider value={{ user, users, login, logout, addUser, updateUser, deleteUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
