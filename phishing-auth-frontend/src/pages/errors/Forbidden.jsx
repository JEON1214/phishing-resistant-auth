
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function Forbidden() {
    const { isAuthenticated, user } = useAuth();

    const returnPath = !isAuthenticated
        ? '/login'
        : user?.role === 'admin'
            ? '/admin/dashboard'
            : '/dashboard';

    const returnLabel = !isAuthenticated
        ? 'Go to Login'
        : 'Return to Dashboard';

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] px-6">
            <div className="w-full max-w-xl text-center">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#888888]">
                    Vaultify / Security
                </p>

                <h1
                    className="text-8xl font-bold tracking-tight text-[#171717] sm:text-9xl"
                    style={{ fontFamily: 'Audiowide, sans-serif' }}
                >
                    403
                </h1>

                <h2 className="mt-6 text-2xl font-semibold text-[#242424]">
                    Access Denied
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#777777]">
                    You don't have permission to access this page.
                    If you believe this is a mistake, please contact
                    your system administrator.
                </p>

                <Link
                    to={returnPath}
                    className="mt-8 inline-flex rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A3A3A]"
                >
                    {returnLabel}
                </Link>

                <p className="mt-12 text-xs tracking-wider text-[#AAAAAA]">
                    VAULTIFY · DIGITAL SECURITY AWARENESS
                </p>
            </div>
        </div>
    );
}

export default Forbidden;
