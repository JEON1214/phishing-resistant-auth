
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    LogOut,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import Brand from './Brand';

function AdminSidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState('');

    const navigation = [
        {
            label: 'Overview',
            path: '/admin/dashboard',
            icon: LayoutDashboard,
        },
        {
            label: 'User Management',
            path: '/admin/users',
            icon: Users,
        },
    ];

    const handleLogout = async () => {
        setLoggingOut(true);
        setError('');

        try {
            await logout();
            navigate('/login', { replace: true });
        } catch {
            setError('Unable to log out. Please try again.');
            setLoggingOut(false);
        }
    };

    return (
        <aside className="flex w-full flex-col bg-[#242424] text-white md:sticky md:top-0 md:h-screen md:min-h-0 md:w-64 md:shrink-0 md:overflow-y-auto">

            {/* Branding */}
            <div className="border-b border-white/10 px-6 py-5">
                <Brand
                    logoClassName="h-10 w-10 brightness-0 invert opacity-75"
                    textClassName="text-[#C0C0C0]"
                />
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-7">
                <p className="mb-5 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#888888]">
                    Administration
                </p>

                <div className="space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-3 py-3 transition ${
                                        isActive
                                            ? 'bg-white/10 font-semibold text-white'
                                            : 'text-[#AAAAAA] hover:bg-white/5 hover:text-white'
                                    }`
                                }
                            >
                                <Icon size={19} />

                                <span className="text-sm">
                                    {item.label}
                                </span>
                            </NavLink>
                        );
                    })}
                </div>
            </nav>

            {/* Administrator Information */}
            <div className="border-t border-white/10 p-4">
                <div className="mb-4 rounded-lg bg-white/5 p-3">
                    <p className="truncate text-sm font-semibold text-white">
                        {user?.name || 'Administrator'}
                    </p>

                    <p className="mt-1 break-all text-xs text-[#999999]">
                        {user?.email || 'No email available'}
                    </p>

                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#C0C0C0]">
                        Administrator
                    </p>
                </div>

                {error && (
                    <p className="mb-3 text-xs text-red-300">
                        {error}
                    </p>
                )}

                <button
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-[#D0A0A0] transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <LogOut size={18} />
                    {loggingOut ? 'Logging out...' : 'Log Out'}
                </button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
