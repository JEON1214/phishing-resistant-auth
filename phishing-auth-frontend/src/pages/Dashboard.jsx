import AdBanner from '../components/ads/AdBanner';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';

function Dashboard() {
    const { user } = useAuth();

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

                    {/* Workspace Section */}
                    <div className="mt-10">
                        <h2
                            className="text-xl text-[#222222]"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Your Workspace
                        </h2>

                        <p className="mt-2 text-sm text-[#888888]">
                            Explore the different areas of Vaultify.
                        </p>

                        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">

                            {/* Password Vault */}
                            <article className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <h3 className="font-semibold text-[#222222]">
                                    Password Vault
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                                    A future space for organizing and managing
                                    password information.
                                </p>

                                <span className="mt-6 inline-block rounded-full bg-[#F0F0F0] px-3 py-1 text-xs font-semibold text-[#777777]">
                                    Coming Soon
                                </span>
                            </article>

                            {/* Security Awareness */}
                            <article className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <h3 className="font-semibold text-[#222222]">
                                    Security Awareness
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                                    Learn about phishing, suspicious links,
                                    and safer online practices.
                                </p>

                                <span className="mt-6 inline-block rounded-full bg-[#F0F0F0] px-3 py-1 text-xs font-semibold text-[#777777]">
                                    Coming Soon
                                </span>
                            </article>

                            {/* Account Profile */}
                            <article className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                                <h3 className="font-semibold text-[#222222]">
                                    Account Profile
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                                    Review your participant account information.
                                </p>

                                <span className="mt-6 inline-block rounded-full bg-[#F0F0F0] px-3 py-1 text-xs font-semibold text-[#777777]">
                                    Coming Soon
                                </span>
                            </article>

                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Dashboard;
