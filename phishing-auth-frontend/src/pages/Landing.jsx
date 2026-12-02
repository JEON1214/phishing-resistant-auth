
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Brand from '../components/Brand';
import AdBanner from '../components/ads/AdBanner';
import AdPopup from '../components/ads/AdPopup';

function Landing() {
    const { isAuthenticated } = useAuth();
    const [showChristmasMessage, setShowChristmasMessage] = useState(false);

    const features = [
        {
            number: '01',
            title: 'Password Management',
            description:
                'Keep your password management organized with a centralized place for your account information.',
        },
        {
            number: '02',
            title: 'Phishing Awareness',
            description:
                'Learn how to recognize suspicious websites, deceptive messages, and common phishing techniques.',
        },
        {
            number: '03',
            title: 'Security Awareness',
            description:
                'Build better digital security habits through practical learning and awareness activities.',
        },
    ];

    return (
        <main className="min-h-screen bg-[#F5F5F5] text-[#222222]">

            {/* Navigation */}
            <header className="sticky top-0 z-50 border-b border-[#E5E5E5] bg-white/95 backdrop-blur-md">
                <nav className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
                    <Link to="/" aria-label="Vaultify homepage">
                        <Brand />
                    </Link>

                    <div className="flex items-center gap-3">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-[#404040]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#444444] transition hover:bg-[#EEEEEE] hover:text-black"
                                >
                                    Log In
                                </Link>

                                <Link
                                    to="/register"
                                    className="rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:bg-[#404040]"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="mx-auto grid w-full max-w-[1600px] items-center gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28 lg:px-12">

                <div>
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#777777]">
                        Digital Security Awareness
                    </p>

                    <h1
                        className="text-4xl font-bold leading-tight tracking-tight text-[#171717] sm:text-5xl lg:text-6xl"
                        style={{ fontFamily: 'Audiowide, sans-serif' }}
                    >
                        Take control of your
                        <span className="block text-[#777777]">
                            digital security.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-[#666666] sm:text-lg">
                        Vaultify helps you understand password security,
                        recognize phishing threats, and develop safer
                        online habits.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            to={isAuthenticated ? '/dashboard' : '/register'}
                            className="rounded-lg bg-[#171717] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#404040]"
                        >
                            {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
                        </Link>

                        <a
                            href="#features"
                            className="rounded-lg border border-[#CCCCCC] bg-white px-7 py-3.5 text-sm font-semibold text-[#333333] transition duration-200 hover:border-[#888888] hover:bg-[#EEEEEE]"
                        >
                            Explore Features
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-3">
                        <div className="h-px w-12 bg-[#999999]" />
                        <span className="text-xs font-medium uppercase tracking-widest text-[#888888]">
                            Stay informed. Stay protected.
                        </span>
                    </div>
                </div>

                {/* Hero Illustration */}
                <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-[#333333] bg-[#171717] p-10 shadow-xl">

                    {/* Decorative Background */}
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                    <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/10" />
                    <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/10" />

                    <div className="relative z-10 text-center">
                        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-lg backdrop-blur-sm">
                            <svg
                                viewBox="0 0 48 48"
                                className="h-16 w-16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M24 4L40 10V21C40 32 33 40 24 44C15 40 8 32 8 21V10L24 4Z"
                                    stroke="white"
                                    strokeWidth="2.4"
                                    strokeLinejoin="round"
                                />
                                <circle cx="24" cy="20" r="4" fill="white" />
                                <path
                                    d="M22 23H26L28 33H20L22 23Z"
                                    fill="white"
                                />
                            </svg>
                        </div>

                        <h2
                            className="mt-8 text-2xl font-normal text-white"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Your Security Matters
                        </h2>

                        <p className="mt-3 text-sm tracking-wide text-[#AAAAAA]">
                            Stay informed. Stay protected.
                        </p>

                        <div className="mx-auto mt-7 h-1 w-12 rounded-full bg-[#777777]" />
                    </div>
                </div>
            </section>

            {/* Advertisement Banner */}
            <section className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 lg:px-12">
                <AdBanner />
            </section>

            {/* Features Section */}
            <section
                id="features"
                className="border-y border-[#E5E5E5] bg-white"
            >
                <div className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12">

                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#777777]">
                            What Vaultify Offers
                        </p>

                        <h2
                            className="mt-5 text-3xl font-bold tracking-tight text-[#171717] sm:text-4xl"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            A smarter approach to online security
                        </h2>

                        <p className="mt-5 leading-relaxed text-[#666666]">
                            Explore the essential areas of password
                            management and phishing awareness.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {features.map((feature) => (
                            <article
                                key={feature.number}
                                className="group rounded-2xl border border-[#E5E5E5] bg-[#FAFAFA] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#999999] hover:bg-white hover:shadow-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold tracking-widest text-[#777777]">
                                        {feature.number}
                                    </span>

                                    <div className="h-px w-10 bg-[#CCCCCC] transition-all duration-300 group-hover:w-16 group-hover:bg-[#333333]" />
                                </div>

                                <h3 className="mt-8 text-xl font-bold text-[#222222]">
                                    {feature.title}
                                </h3>

                                <p className="mt-4 leading-7 text-[#666666]">
                                    {feature.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12">
                <div className="relative overflow-hidden rounded-3xl bg-[#171717] px-8 py-16 text-center text-white sm:px-14">

                    <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10" />
                    <div className="absolute -left-20 -bottom-40 h-80 w-80 rounded-full border border-white/10" />

                    <div className="relative z-10">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#AAAAAA]">
                            Start Your Journey
                        </p>

                        <h2
                            className="mt-5 text-3xl font-normal sm:text-4xl"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Make security a habit.
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#AAAAAA]">
                            Start exploring practical ways to improve your
                            awareness of online threats.
                        </p>

                        <Link
                            to={isAuthenticated ? '/dashboard' : '/register'}
                            className="mt-9 inline-block rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[#171717] transition duration-200 hover:bg-[#DADADA]"
                        >
                            {isAuthenticated ? 'Open Dashboard' : 'Create an Account'}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-[#E5E5E5] bg-white">
                <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5 px-5 py-9 text-sm text-[#777777] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
                    <Brand compact />

                    <p>
                        © {new Date().getFullYear()} Vaultify. All rights reserved.
                    </p>

                    <button
                        type="button"
                        onClick={() => setShowChristmasMessage(true)}
                        className="inline-flex items-center gap-2 self-start rounded-lg border border-[#E5E5E5] px-4 py-2 text-xs font-semibold text-[#666666] transition hover:border-[#999999] hover:bg-[#F5F5F5] hover:text-[#171717] sm:self-auto"
                    >
                        <span aria-hidden="true">🎁</span>
                        A little Christmas surprise
                    </button>
                </div>
            </footer>

            {/* Christmas Easter Egg Modal */}
            {showChristmasMessage && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-5 backdrop-blur-sm"
                    onClick={() => setShowChristmasMessage(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="christmas-title"
                        className="relative w-full max-w-md rounded-2xl border border-[#E5E5E5] bg-white p-8 text-center shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setShowChristmasMessage(false)}
                            aria-label="Close Christmas message"
                            className="absolute right-4 top-4 rounded-full px-3 py-1 text-lg text-[#888888] transition hover:bg-[#EEEEEE] hover:text-[#171717]"
                        >
                            ×
                        </button>

                        <div className="text-5xl" aria-hidden="true">
                            🎄
                        </div>

                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-[#888888]">
                            A little holiday surprise
                        </p>

                        <h2
                            id="christmas-title"
                            className="mt-4 text-2xl text-[#171717]"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Merry Christmas!
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-[#666666]">
                            May your holidays be filled with joy, warmth,
                            and meaningful moments. As you celebrate,
                            remember to keep your digital world safe
                            and secure.
                        </p>

                        <p className="mt-5 text-sm font-semibold text-[#333333]">
                            Warm wishes from Vaultify. ✨
                        </p>

                        <button
                            type="button"
                            onClick={() => setShowChristmasMessage(false)}
                            className="mt-7 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#404040]"
                        >
                            Thank you!
                        </button>
                    </div>
                </div>
            )}

            {/* Existing Advertisement Popup */}
            <AdPopup />
        </main>
    );
}

export default Landing;
