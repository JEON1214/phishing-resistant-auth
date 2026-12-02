
import { useCallback, useEffect, useState } from 'react';
import {
    Search,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Users,
    Download,
} from 'lucide-react';

import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import AdminSidebar from '../../components/AdminSidebar';

function AdminUsers() {
    const { user } = useAuth();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloadingUserId, setDownloadingUserId] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError('');

        try {
            const response = await api.get('/api/admin/users', {
                params: {
                    search,
                    page,
                },
            });

            setUsers(response.data.data || []);
            setLastPage(response.data.last_page || 1);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load user accounts.'
            );
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        setSearch(searchInput.trim());
        setSuccess('');
    };

    const handleDelete = async (account) => {
        if (account.role !== 'participant') return;

        const confirmed = window.confirm(
            `Are you sure you want to delete ${account.name}'s account? This action cannot be undone.`
        );

        if (!confirmed) return;

        setError('');
        setSuccess('');

        try {
            const response = await api.delete(
                `/api/admin/users/${account.id}`
            );

            setSuccess(
                response.data.message || 'User deleted successfully.'
            );

            if (users.length === 1 && page > 1) {
                setPage((previous) => previous - 1);
            } else {
                await fetchUsers();
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to delete this account.'
            );
        }
    };

    // Download an individual participant's CSV
    const handleDownload = async (account) => {
        setDownloadingUserId(account.id);
        setError('');
        setSuccess('');

        try {
            const response = await api.get(
                `/api/admin/users/${account.id}/export`,
                {
                    responseType: 'blob',
                }
            );

            const blob = new Blob(
                [response.data],
                { type: 'text/csv;charset=utf-8;' }
            );

            const downloadUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = downloadUrl;
            link.download = `vaultify-participant-${account.id}-${new Date().toISOString().slice(0, 10)}.csv`;

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            window.setTimeout(() => {
                window.URL.revokeObjectURL(downloadUrl);
            }, 1000);

            setSuccess(
                `${account.name}'s CSV downloaded successfully.`
            );
        } catch (err) {
            setError(
                'Unable to download this participant’s CSV. Please try again.'
            );
        } finally {
            setDownloadingUserId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return '—';

        return new Date(date).toLocaleDateString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const isCurrentUser = (account) =>
        String(account.id) === String(user?.id);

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
                        User Management
                    </h1>

                    <p className="mt-2 text-sm text-[#777777]">
                        View registered participants and their vault activity.
                    </p>
                </header>

                <div className="mx-auto max-w-7xl p-6 md:p-10">

                    {/* Page Introduction */}
                    <div className="rounded-2xl border border-[#E5E5E5] bg-white p-7 shadow-sm">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                <Users size={24} className="text-[#444444]" />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold text-[#222222]">
                                    Registered Participants
                                </h2>

                                <p className="mt-1 text-sm text-[#888888]">
                                    View participant accounts and their saved vault entries.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Feedback Messages */}
                    {error && (
                        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mt-6 rounded-lg border border-[#D5D5D5] bg-white p-4 text-sm text-[#333333]">
                            {success}
                        </div>
                    )}

                    {/* Search */}
                    <section className="mt-8">
                        <form
                            onSubmit={handleSearch}
                            className="flex flex-col gap-3 sm:flex-row"
                        >
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999999]"
                                />

                                <input
                                    type="text"
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    placeholder="Search by name or email..."
                                    className="w-full rounded-lg border border-[#D5D5D5] bg-white py-3 pl-11 pr-4 text-sm text-[#222222] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#555555] focus:ring-2 focus:ring-[#E5E5E5]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#333333]"
                            >
                                Search
                            </button>
                        </form>

                        <p className="mt-3 text-xs text-[#999999]">
                            Each participant's CSV contains their profile information and saved simulated vault entries.
                        </p>
                    </section>

                    {/* User Table */}
                    <section className="mt-6 overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
                        <div className="border-b border-[#E5E5E5] px-6 py-5">
                            <h3 className="font-semibold text-[#222222]">
                                Participant Accounts
                            </h3>

                            <p className="mt-1 text-xs text-[#888888]">
                                Personal profile information is managed by participants themselves.
                            </p>
                        </div>

                        {loading ? (
                            <div className="p-10 text-center text-sm text-[#888888]">
                                Loading accounts...
                            </div>
                        ) : users.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[850px] text-left">
                                    <thead className="border-b border-[#E5E5E5] bg-[#FAFAFA]">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                Participant
                                            </th>

                                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                Contact Number
                                            </th>

                                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                Vault Entries
                                            </th>

                                            <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                Date Registered
                                            </th>

                                            <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#777777]">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-[#EEEEEE]">
                                        {users.map((account) => (
                                            <tr key={account.id}>
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-semibold text-[#222222]">
                                                        {account.name}
                                                    </p>

                                                    <p className="mt-1 text-xs text-[#888888]">
                                                        {account.email}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-[#777777]">
                                                    {account.profile?.contact_number || '—'}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span className="inline-flex min-w-10 items-center justify-center rounded-full bg-[#F0F0F0] px-3 py-1 text-xs font-semibold text-[#333333]">
                                                        {account.password_entries_count ?? 0}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-[#777777]">
                                                    {formatDate(account.created_at)}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-2">

                                                        {/* Individual CSV Download */}
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDownload(account)}
                                                            disabled={downloadingUserId !== null}
                                                            title={`Download ${account.name}'s simulated vault records`}
                                                            className="rounded-lg border border-[#E5E5E5] p-2 text-[#555555] transition hover:bg-[#F0F0F0] hover:text-[#171717] disabled:cursor-not-allowed disabled:opacity-40"
                                                        >
                                                            <Download size={16} />
                                                        </button>

                                                        {/* Delete Participant */}
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(account)}
                                                            disabled={
                                                                account.role !== 'participant' ||
                                                                isCurrentUser(account) ||
                                                                downloadingUserId !== null
                                                            }
                                                            title={
                                                                account.role !== 'participant'
                                                                    ? 'Administrator accounts cannot be deleted'
                                                                    : isCurrentUser(account)
                                                                        ? 'You cannot delete your own account'
                                                                        : 'Delete participant account'
                                                            }
                                                            className="rounded-lg border border-[#E5E5E5] p-2 text-[#A66A6A] transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="p-10 text-center">
                                <Users
                                    size={32}
                                    className="mx-auto text-[#BBBBBB]"
                                />

                                <p className="mt-4 text-sm font-medium text-[#555555]">
                                    No participants found.
                                </p>

                                <p className="mt-1 text-xs text-[#999999]">
                                    Try another search term.
                                </p>
                            </div>
                        )}

                        {/* Pagination */}
                        {!loading && users.length > 0 && (
                            <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E5E5E5] px-6 py-4 sm:flex-row">
                                <p className="text-xs text-[#888888]">
                                    Page {page} of {lastPage}
                                </p>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setPage((previous) => Math.max(1, previous - 1))}
                                        disabled={page <= 1}
                                        className="flex items-center gap-2 rounded-lg border border-[#D5D5D5] px-4 py-2 text-sm text-[#555555] transition hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronLeft size={16} />
                                        Previous
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setPage((previous) => Math.min(lastPage, previous + 1))}
                                        disabled={page >= lastPage}
                                        className="flex items-center gap-2 rounded-lg border border-[#D5D5D5] px-4 py-2 text-sm text-[#555555] transition hover:bg-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Next
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>
                </div>
            </section>
        </main>
    );
}

export default AdminUsers;
