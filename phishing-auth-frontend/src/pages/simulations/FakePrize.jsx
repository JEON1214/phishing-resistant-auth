
import { Link } from 'react-router-dom';
import { Gift, ShieldAlert, ArrowLeft } from 'lucide-react';

function FakePrize() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-5 py-10">
            <section className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white shadow-sm">
                <div className="bg-[#292929] px-8 py-10 text-center text-white">
                    <Gift size={42} className="mx-auto mb-4 text-[#C0C0C0]" />

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C0C0C0]">
                        Advertisement Simulation
                    </p>

                    <h1 className="mt-4 text-2xl font-bold">
                        Congratulations!
                    </h1>

                    <p className="mt-2 text-sm text-[#D0D0D0]">
                        You've supposedly won an exclusive reward.
                    </p>
                </div>

                <div className="p-8">
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
                        <div className="flex items-center gap-2 text-amber-800">
                            <ShieldAlert size={19} />
                            <h2 className="font-semibold">
                                This was a simulated advertisement.
                            </h2>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-amber-900">
                            No actual prize was awarded. This activity demonstrates
                            how misleading advertisements can encourage people
                            to click without checking whether an offer is legitimate.
                        </p>
                    </div>

                    <h2 className="mt-7 text-lg font-bold text-[#222222]">
                        Warning signs to remember
                    </h2>

                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#555555]">
                        <li>• Unexpected messages claiming you've won something.</li>
                        <li>• Offers that pressure you to act immediately.</li>
                        <li>• Requests for personal information to claim a reward.</li>
                        <li>• Rewards that sound too good to be true.</li>
                    </ul>

                    <div className="mt-7 rounded-xl bg-[#F5F5F5] p-5">
                        <p className="text-sm font-semibold text-[#222222]">
                            Remember:
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                            Verify the source of an offer before clicking links
                            or sharing information. Never provide real passwords
                            or sensitive account details to claim a prize.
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

export default FakePrize;
