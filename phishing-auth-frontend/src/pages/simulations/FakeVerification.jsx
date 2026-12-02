
import { Link } from 'react-router-dom';
import { ShieldAlert, LockKeyhole, ArrowLeft } from 'lucide-react';

function FakeVerification() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-5 py-10">
            <section className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
                <div className="bg-[#292929] px-8 py-10 text-center text-white">
                    <LockKeyhole size={42} className="mx-auto mb-4 text-[#C0C0C0]" />

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C0C0C0]">
                        Security Alert Simulation
                    </p>

                    <h1 className="mt-4 text-2xl font-bold">
                        Is Your Account at Risk?
                    </h1>

                    <p className="mt-2 text-sm text-[#D0D0D0]">
                        This simulated alert demonstrates urgency-based tactics.
                    </p>
                </div>

                <div className="p-8">
                    <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                        <div className="flex items-center gap-2 text-red-800">
                            <ShieldAlert size={19} />
                            <h2 className="font-semibold">
                                This was a simulated security notice.
                            </h2>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-red-900">
                            Your account was not actually at risk. This activity
                            demonstrates how fake security warnings can create
                            panic and pressure people into clicking suspicious links.
                        </p>
                    </div>

                    <h2 className="mt-7 text-lg font-bold text-[#222222]">
                        Warning signs to remember
                    </h2>

                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#555555]">
                        <li>• Unexpected warnings about account suspension or compromise.</li>
                        <li>• Messages that demand immediate action.</li>
                        <li>• Links that lead to unfamiliar or suspicious websites.</li>
                        <li>• Requests to disclose passwords or verification codes.</li>
                    </ul>

                    <div className="mt-7 rounded-xl bg-[#F5F5F5] p-5">
                        <p className="text-sm font-semibold text-[#222222]">
                            Remember:
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                            If you receive an unexpected security alert, visit
                            the service's official website directly. Do not rely
                            on links supplied in suspicious messages.
                        </p>
                    </div>

                    <Link
                        to="/dashboard"
                        className="mt-7 flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333333]"
                    >
                        <ArrowLeft size={16} />
                        Return to Dashboard
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default FakeVerification;
