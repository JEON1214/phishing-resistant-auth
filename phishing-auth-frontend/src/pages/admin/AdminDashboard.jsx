import { useEffect, useState } from 'react';
import {
    Users,
    UserRound,
    ShieldCheck,
    CalendarDays,
} from 'lucide-react';

import api from '../../services/api';
import AdminSidebar from '../../components/AdminSidebar';
import { useAuth } from '../../context/AuthContext';

function AdminDashboard() {
    const { user } = useAuth();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await api.get('/api/admin/dashboard');
                setDashboard(response.data.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    'Unable to load dashboard information.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const statistics = [
        {
            label: 'Total Users',
            value: dashboard?.total_users ?? 0,
            icon: Users,
            description: 'All registered accounts',
        },
        {
            label: 'Participants',
            value: dashboard?.total_participants ?? 0,
            icon: UserRound,
            description: 'Registered participant accounts',
        },
        {
            label: 'Administrators',
            value: dashboard?.total_admins ?? 0,
            icon: ShieldCheck,
            description: 'Accounts with admin access',
        },
    ];

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <main className="min-h-screen bg-[#F5F5F5] md:flex">
            <AdminSidebar />

            <section className="min-w-0 flex-1">
                {/* Header */}
                <header className="border-b border-[#E5E5E5] bg-white px-6 py-5">
                    <h1
                        className="text-xl text-[#171717]"
                        style={{ fontFamily: 'Audiowide, sans-serif' }}
                    >
                        Admin Overview
                    </h1>

                    <p className="mt-2 text-sm text-[#777777]">
                        Manage accounts and monitor the Vaultify platform.
                    </p>
                </header>

                <div className="mx-auto max-w-7xl p-6 md:p-10">

                    {/* Welcome Section */}
                    <section className="rounded-2xl border border-[#E5E5E5] bg-white p-8 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#888888]">
                            Administration Panel
                        </p>

                        <h2
                            className="mt-4 text-2xl text-[#171717] md:text-3xl"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Welcome, {user?.name || 'Administrator'}!
                        </h2>

                        <p className="mt-4 max-w-2xl leading-relaxed text-[#666666]">
                            Monitor registered accounts and manage
                            participant access from your administrative
                            workspace.
                        </p>
                    </section>

                    {/* Statistics */}
                    <section className="mt-10">
                        <div>
                            <h2
                                className="text-xl text-[#222222]"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                Platform Statistics
                            </h2>

                            <p className="mt-2 text-sm text-[#888888]">
                                Overview of registered Vaultify accounts.
                            </p>
                        </div>

                        {error && (
                            <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {statistics.map((statistic) => {
                                const Icon = statistic.icon;

                                return (
                                    <article
                                        key={statistic.label}
                                        className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                                <Icon
                                                    size={22}
                                                    className="text-[#444444]"
                                                />
                                            </div>

                                            <CalendarDays
                                                size={17}
                                                className="text-[#AAAAAA]"
                                            />
                                        </div>

                                        <p className="mt-5 text-sm font-medium text-[#777777]">
                                            {statistic.label}
                                        </p>

                                        <p className="mt-2 text-3xl font-semibold tabular-nums text-[#171717]">
                                            {loading ? '—' : statistic.value}
                                        </p>

                                        <p className="mt-2 text-xs text-[#999999]">
                                            {statistic.description}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </section>

                    {/* Recent Registrations */}
                    <section className="mt-10">
                        <div>
                            <h2
                                className="text-xl text-[#222222]"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                Recent Registrations
                            </h2>

                            <p className="mt-2 text-sm text-[#888888]">
                                The five most recently registered accounts.
                            </p>
                        </div>

                        <div className="mt-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
                            {loading ? (
                                <p className="p-6 text-sm text-[#888888]">
                                    Loading registrations...
                                </p>
                            ) : error ? (
                                <p className="p-6 text-sm text-[#888888]">
                                    Registration data is unavailable.
                                </p>
                            ) : dashboard?.recent_registrations?.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[600px] text-left">
                                        <thead className="border-b border-[#E5E5E5] bg-[#FAFAFA]">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                    Name
                                                </th>
                                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                    Email
                                                </th>
                                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                    Role
                                                </th>
                                                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                    Registered
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-[#EEEEEE]">
                                            {dashboard.recent_registrations.map((account) => (
                                                <tr key={account.id}>
                                                    <td className="px-6 py-4 text-sm font-medium text-[#222222]">
                                                        {account.name}
                                                    </td>

                                                    <td className="px-6 py-4 text-sm text-[#777777]">
                                                        {account.email}
                                                    </td>

                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                                                            account.role === 'admin'
                                                                ? 'bg-[#E5E5E5] text-[#333333]'
                                                                : 'bg-[#F5F5F5] text-[#777777]'
                                                        }`}>
                                                            {account.role}
                                                        </span>
                                                    </td>

                                                    <td className="px-6 py-4 text-sm text-[#777777]">
                                                        {formatDate(account.created_at)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="p-6 text-sm text-[#888888]">
                                    No registrations found.
                                </p>
                            )}
                        </div>
                    </section>
                </div>
            </section>
        </main>
    );
}

export default AdminDashboard;
