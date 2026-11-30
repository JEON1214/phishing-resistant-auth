
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Brand from './Brand';

function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState('');

    const navigation = [
        { label: 'Overview', icon: '⌂', path: '/dashboard', active: true },
        { label: 'Password Vault', icon: '▣', comingSoon: true },
        { label: 'Security Awareness', icon: '◈', comingSoon: true },
        { label: 'Profile', icon: '○', comingSoon: true },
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
        <aside className="flex w-full flex-col bg-[#242424] text-white md:min-h-screen md:w-64 md:shrink-0">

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
                    Workspace
                </p>

                <div className="space-y-2">
                    {navigation.map((item) => (
                        <div
                            key={item.label}
                            className={`flex items-center justify-between rounded-lg px-3 py-3 transition ${
                                item.active
                                    ? 'bg-white/10 font-semibold text-white'
                                    : 'text-[#AAAAAA]'
                            } ${
                                item.comingSoon
                                    ? 'cursor-not-allowed opacity-50'
                                    : ''
                            }`}
                            title={item.comingSoon ? 'Coming soon' : undefined}
                        >
                            <span className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center text-lg">
                                    {item.icon}
                                </span>

                                <span className="text-sm">
                                    {item.label}
                                </span>
                            </span>

                            {item.comingSoon && (
                                <span className="text-[10px] font-medium uppercase tracking-wide text-[#888888]">
                                    Soon
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </nav>

            {/* User Information and Logout */}
            <div className="border-t border-white/10 p-4">
                <div className="mb-4 rounded-lg bg-white/5 p-3">
                    <p className="truncate text-sm font-semibold text-white">
                        {user?.name || 'Participant'}
                    </p>

                    <p className="mt-1 break-all text-xs text-[#999999]">
                        {user?.email || 'No email available'}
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
                    className="w-full rounded-lg px-3 py-3 text-left text-sm font-semibold text-[#D0A0A0] transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loggingOut ? 'Logging out...' : '↪ Log Out'}
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
