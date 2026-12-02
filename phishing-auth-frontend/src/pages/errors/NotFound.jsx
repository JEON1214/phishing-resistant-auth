
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-6">
            <div className="w-full max-w-xl text-center">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#888888]">
                    Vaultify / Error
                </p>

                <h1
                    className="text-8xl font-bold tracking-tight text-[#171717] sm:text-9xl"
                    style={{ fontFamily: 'Audiowide, sans-serif' }}
                >
                    404
                </h1>

                <h2 className="mt-6 text-2xl font-semibold text-[#242424]">
                    Page Not Found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#777777]">
                    The page you're looking for doesn't exist, may have been
                    moved, or the URL might be incorrect.
                </p>

                <Link
                    to="/"
                    className="mt-8 inline-flex rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A3A3A]"
                >
                    Return to Home
                </Link>

                <p className="mt-12 text-xs tracking-wider text-[#AAAAAA]">
                    VAULTIFY · DIGITAL SECURITY AWARENESS
                </p>
            </div>
        </div>
    );
}

export default NotFound;
