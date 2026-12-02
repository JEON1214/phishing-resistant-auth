
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    LockKeyhole,
    ShieldCheck,
    UserRound,
    ArrowRight,
    Info,
    Plus,
} from 'lucide-react';

import AdBanner from '../components/ads/AdBanner';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import passwordEntryService from '../services/passwordEntryService';

function Dashboard() {
    const { user } = useAuth();
    const [needsVaultifyEntry, setNeedsVaultifyEntry] = useState(false);
    const [checkingVault, setCheckingVault] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const checkVaultifyEntry = async () => {
            try {
                const entries = await passwordEntryService.getAll();

                const hasVaultifyAccount = entries.some(
                    (entry) =>
                        entry.title?.trim().toLowerCase() === 'vaultify account'
                );

                if (isMounted) {
                    setNeedsVaultifyEntry(!hasVaultifyAccount);
                }
            } catch (error) {
                console.error('Unable to check vault entries:', error);
            } finally {
                if (isMounted) {
                    setCheckingVault(false);
                }
            }
        };

        checkVaultifyEntry();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <main className="min-h-screen bg-[#F5F5F5] md:flex">

            <Sidebar />

            <section className="min-w-0 flex-1">
                <header className="border-b border-[#E5E5E5] bg-white px-6 py-5">
                    <h1
                        className="text-xl text-[#171717]"
                        style={{ fontFamily: 'Audiowide, sans-serif' }}
                    >
                        Overview
                    </h1>

                    <p className="mt-2 text-sm text-[#777777]">
                        Welcome to your Vaultify workspace.
                    </p>
                </header>

                <div className="mx-auto max-w-7xl p-6 md:p-10">

                    {/* Welcome Section */}
                    <div className="rounded-2xl border border-[#E5E5E5] bg-white p-8 shadow-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#888888]">
                            Participant Dashboard
                        </p>

                        <h2
                            className="mt-4 text-3xl text-[#171717]"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Welcome, {user?.name || 'Participant'}!
                        </h2>

                        {/* Advertisement Banner */}
                        <section className="mt-8">
                            <AdBanner />
                        </section>

                        <p className="mt-4 max-w-2xl leading-relaxed text-[#666666]">
                            Manage your security learning experience and
                            explore the tools and resources available in
                            Vaultify.
                        </p>
                    </div>

                    {/* Vaultify Account Onboarding */}
                    {!checkingVault && needsVaultifyEntry && (
                        <div className="mt-7 flex flex-col gap-5 rounded-xl border border-[#D6D6D6] bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                    <Info size={22} className="text-[#555555]" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-[#222222]">
                                        Get Started With Your Password Vault
                                    </p>

                                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#777777]">
                                        Before adding other accounts, start by
                                        saving your Vaultify demo account.
                                        Create an entry titled{' '}
                                        <span className="font-semibold text-[#444444]">
                                            Vaultify Account
                                        </span>{' '}
                                        using your fictional demonstration
                                        credentials.
                                    </p>

                                    <p className="mt-2 text-xs leading-relaxed text-[#999999]">
                                        Use fictional credentials only. Never
                                        save real account passwords.
                                    </p>
                                </div>
                            </div>

                            <Link
                                to="/vault/create"
                                state={{ onboarding: true }}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333333]"
                            >
                                <Plus size={17} />
                                Add Vaultify Account
                            </Link>
                        </div>
                    )}

                    {/* Workspace Section */}
                    <div className="mt-10">
                        <h2
                            className="text-xl text-[#222222]"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Your Workspace
                        </h2>

                        <p className="mt-2 text-sm text-[#888888]">
                            Access your available tools and account settings.
                        </p>

                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {/* Password Vault */}
                            <article className="flex flex-col rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                    <LockKeyhole size={22} className="text-[#444444]" />
                                </div>

                                <h3 className="mt-5 font-semibold text-[#222222]">
                                    Password Vault
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#777777]">
                                    Explore and organize your fictional
                                    demonstration credentials in the Vaultify
                                    simulation.
                                </p>

                                <Link
                                    to="/vault"
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#333333] transition hover:text-[#777777]"
                                >
                                    Open Password Vault
                                    <ArrowRight size={16} />
                                </Link>
                            </article>

                            {/* Security Awareness */}
                            <article className="flex flex-col rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                    <ShieldCheck size={22} className="text-[#444444]" />
                                </div>

                                <h3 className="mt-5 font-semibold text-[#222222]">
                                    Security Awareness
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#777777]">
                                    Learn about phishing, suspicious links,
                                    and safer online practices.
                                </p>

                                <a
                                    href="https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3A3A3A]"
                                >
                                    Explore Security Tips
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </article>

                            {/* Account Profile */}
                            <article className="flex flex-col rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                    <UserRound size={22} className="text-[#444444]" />
                                </div>

                                <h3 className="mt-5 font-semibold text-[#222222]">
                                    Account Profile
                                </h3>

                                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#777777]">
                                    View your account information and update
                                    your participant profile details.
                                </p>

                                <Link
                                    to="/profile"
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#333333] transition hover:text-[#777777]"
                                >
                                    Manage Profile
                                    <ArrowRight size={16} />
                                </Link>
                            </article>

                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Dashboard;
