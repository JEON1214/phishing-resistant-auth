import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Search,
    Plus,
    LockKeyhole,
    Eye,
    EyeOff,
    Globe,
    Pencil,
    Trash2,
    ShieldAlert,
    CheckCircle2,
    Info,
} from 'lucide-react';

import passwordEntryService from '../services/passwordEntryService';
import Sidebar from '../components/Sidebar';

function PasswordVault() {
    const [entries, setEntries] = useState([]);
    const [search, setSearch] = useState('');
    const [visiblePasswords, setVisiblePasswords] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchEntries();
    }, []);

    const fetchEntries = async () => {
        try {
            setLoading(true);
            setError('');

            const data = await passwordEntryService.getAll();
            setEntries(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to load vault entries.'
            );
        } finally {
            setLoading(false);
        }
    };

    const hasVaultifyAccount = useMemo(() => {
        return entries.some(
            (entry) =>
                entry.title.trim().toLowerCase() === 'vaultify account'
        );
    }, [entries]);

    const filteredEntries = useMemo(() => {
        const keyword = search.toLowerCase();

        return entries.filter((entry) =>
            entry.title.toLowerCase().includes(keyword) ||
            entry.username.toLowerCase().includes(keyword)
        );
    }, [entries, search]);

    const togglePassword = (id) => {
        setVisiblePasswords((previous) => ({
            ...previous,
            [id]: !previous[id],
        }));
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this vault entry?'
        );

        if (!confirmed) return;

        try {
            await passwordEntryService.delete(id);

            setEntries((previous) =>
                previous.filter((entry) => entry.id !== id)
            );
        } catch (err) {
            alert(
                err.response?.data?.message ||
                'Unable to delete this entry.'
            );
        }
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#F5F5F5] text-[#171717] md:flex-row">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="min-w-0 flex-1 px-6 py-10 md:px-12">
                <div className="mx-auto max-w-7xl">

                    {/* Header */}
                    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                        <div>
                            <Link
                                to="/dashboard"
                                className="mb-3 inline-block text-sm text-[#777] transition hover:text-black"
                            >
                                ← Back to Dashboard
                            </Link>

                            <h1
                                className="text-3xl font-bold tracking-tight"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                Password Vault
                            </h1>

                            <p className="mt-2 text-sm text-[#777]">
                                Manage your saved account entries.
                            </p>
                        </div>

                        <Link
                            to="/vault/create"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333]"
                        >
                            <Plus size={18} />
                            Add Entry
                        </Link>
                    </div>

                    {/* Simulation Notice */}
                    <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#D6D6D6] bg-white p-4">
                        <ShieldAlert
                            size={21}
                            className="mt-0.5 shrink-0 text-[#777]"
                        />

                        <div>
                            <p className="text-sm font-semibold">
                                Educational Simulation
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#777]">
                                Use fictional demonstration credentials only.
                                Never enter real passwords or personal account
                                information.
                            </p>
                        </div>
                    </div>

                    {/* Vaultify Account Reminder */}
                    {!loading && !error && (
                        <div className={`mb-7 flex items-start gap-3 rounded-xl border p-5 ${
                            hasVaultifyAccount
                                ? 'border-[#D6D6D6] bg-white'
                                : 'border-[#BDBDBD] bg-[#EEEEEE]'
                        }`}>
                            {hasVaultifyAccount ? (
                                <CheckCircle2
                                    size={22}
                                    className="mt-0.5 shrink-0 text-[#555]"
                                />
                            ) : (
                                <Info
                                    size={22}
                                    className="mt-0.5 shrink-0 text-[#555]"
                                />
                            )}

                            <div className="min-w-0">
                                <p className="text-sm font-semibold">
                                    {hasVaultifyAccount
                                        ? 'Vaultify Account Added'
                                        : 'Start With Your Vaultify Account'}
                                </p>

                                <p className="mt-1 text-xs leading-relaxed text-[#777]">
                                    {hasVaultifyAccount
                                        ? 'You have saved your Vaultify demo account. You can now add other fictional account entries to your vault.'
                                        : 'Before adding other accounts, start by saving your Vaultify demo account credentials. Use the same fictional credentials you used to sign in to this demonstration account.'}
                                </p>

                                {!hasVaultifyAccount && (
                                    <Link
                                        to="/vault/create"
                                        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#171717] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#333]"
                                    >
                                        <Plus size={15} />
                                        Add Vaultify Account
                                    </Link>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Search and Count */}
                    <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div className="relative w-full sm:max-w-md">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#999]"
                            />

                            <input
                                type="text"
                                placeholder="Search saved entries..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-lg border border-[#E0E0E0] bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#777]"
                            />
                        </div>

                        <p className="text-sm text-[#777]">
                            {entries.length} saved {entries.length === 1 ? 'entry' : 'entries'}
                        </p>
                    </div>

                    {/* Content */}
                    {loading ? (
                        <div className="rounded-xl border border-[#E5E5E5] bg-white p-12 text-center text-sm text-[#777]">
                            Loading vault entries...
                        </div>
                    ) : error ? (
                        <div className="rounded-xl border border-red-200 bg-white p-8 text-center">
                            <p className="text-sm text-red-600">{error}</p>

                            <button
                                onClick={fetchEntries}
                                className="mt-4 text-sm font-semibold underline"
                            >
                                Try again
                            </button>
                        </div>
                    ) : filteredEntries.length === 0 ? (
                        <div className="rounded-xl border border-[#E5E5E5] bg-white px-6 py-16 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F0F0F0]">
                                <LockKeyhole size={25} className="text-[#777]" />
                            </div>

                            <h2 className="text-lg font-semibold">
                                {search ? 'No matching entries' : 'Your vault is empty'}
                            </h2>

                            <p className="mt-2 text-sm text-[#888]">
                                {search
                                    ? 'Try searching with a different keyword.'
                                    : 'Start by adding your Vaultify demo account.'}
                            </p>

                            {!search && (
                                <Link
                                    to="/vault/create"
                                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333]"
                                >
                                    <Plus size={17} />
                                    Add First Entry
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {filteredEntries.map((entry) => (
                                <div
                                    key={entry.id}
                                    className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm transition hover:shadow-md"
                                >
                                    <div className="mb-5 flex items-start justify-between">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                                <Globe size={21} className="text-[#555]" />
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="truncate font-semibold">
                                                    {entry.title}
                                                </h3>

                                                <p className="text-xs text-[#999]">
                                                    {entry.title.trim().toLowerCase() === 'vaultify account'
                                                        ? 'Vaultify demo account'
                                                        : 'Saved account'}
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleDelete(entry.id)}
                                            className="rounded-lg p-2 text-[#999] transition hover:bg-red-50 hover:text-red-600"
                                            title="Delete entry"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <p className="mb-1 text-xs font-medium text-[#999]">
                                                USERNAME
                                            </p>

                                            <p className="truncate text-sm">
                                                {entry.username}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="mb-1 text-xs font-medium text-[#999]">
                                                PASSWORD
                                            </p>

                                            <div className="flex items-center justify-between gap-2">
                                                <p className="truncate text-sm tracking-wider">
                                                    {visiblePasswords[entry.id]
                                                        ? entry.password
                                                        : '••••••••••••'}
                                                </p>

                                                <button
                                                    onClick={() => togglePassword(entry.id)}
                                                    className="shrink-0 text-[#888] transition hover:text-black"
                                                    title={
                                                        visiblePasswords[entry.id]
                                                            ? 'Hide password'
                                                            : 'Show password'
                                                    }
                                                >
                                                    {visiblePasswords[entry.id]
                                                        ? <EyeOff size={17} />
                                                        : <Eye size={17} />}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-5 border-t border-[#EEEEEE] pt-4">
                                        <Link
                                            to={`/vault/${entry.id}/edit`}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#555] transition hover:text-black"
                                        >
                                            <Pencil size={15} />
                                            Edit Entry
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default PasswordVault;
