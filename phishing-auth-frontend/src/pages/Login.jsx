import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Brand from '../components/Brand';

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const successMessage = location.state?.message;

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setLoading(true);

        try {
            const authenticatedUser = await login(formData);

            if (authenticatedUser?.role === 'admin') {
                navigate('/admin/dashboard', { replace: true });
            } else {
                navigate('/dashboard', { replace: true });
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setError(
                    error.response.data.errors?.email?.[0] ||
                    'The provided credentials are incorrect.'
                );
            } else {
                setError('Unable to log in. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#F5F5F5] p-4 sm:p-8">
            <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl">

                {/* Left Branding Panel */}
                <section className="hidden w-1/2 flex-col justify-between bg-[#171717] p-12 text-white md:flex">
                    <Brand
                        logoClassName="h-11 w-11 brightness-0 invert opacity-75"
                        textClassName="text-[#C0C0C0]"
                    />

                    <div className="max-w-md">
                        <h1
                            className="text-4xl leading-tight"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Welcome Back.
                        </h1>

                        <p className="mt-5 text-base leading-7 text-[#BDBDBD]">
                            Your digital security journey continues here.
                            Sign in to access your Vaultify dashboard.
                        </p>
                    </div>

                    <p className="text-xs text-[#888888]">
                        VAULTIFY &copy; {new Date().getFullYear()}
                    </p>
                </section>

                {/* Right Login Panel */}
                <section className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 md:w-1/2 md:px-14">
                    <div className="mx-auto w-full max-w-md">

                        {/* Mobile Branding */}
                        <div className="mb-10 md:hidden">
                            <Brand />
                        </div>

                        <div className="mb-8">
                            <h2
                                className="text-3xl text-[#171717]"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                Log In
                            </h2>

                            <p className="mt-3 text-sm text-[#777777]">
                                Enter your credentials to continue.
                            </p>
                        </div>

                        {successMessage && (
                            <div className="mb-5 rounded-lg border border-[#D5D5D5] bg-[#F5F5F5] p-3 text-sm text-[#333333]">
                                {successMessage}
                            </div>
                        )}

                        {error && (
                            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-[#333333]"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                    className="w-full rounded-lg border border-[#D5D5D5] bg-white px-4 py-3 text-[#222222] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#555555] focus:ring-2 focus:ring-[#E5E5E5]"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-medium text-[#333333]"
                                >
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-lg border border-[#D5D5D5] bg-white px-4 py-3 text-[#222222] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#555555] focus:ring-2 focus:ring-[#E5E5E5]"
                                    placeholder="Enter your password"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-[#171717] px-4 py-3 font-semibold text-white transition hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? 'Logging in...' : 'Log In'}
                            </button>
                        </form>

                        <p className="mt-7 text-center text-sm text-[#777777]">
                            Don't have an account?{' '}
                            <Link
                                to="/register"
                                className="font-semibold text-[#171717] underline decoration-[#AAAAAA] underline-offset-4 transition hover:text-[#666666]"
                            >
                                Register
                            </Link>
                        </p>

                        <div className="mt-8 text-center">
                            <Link
                                to="/"
                                className="text-sm text-[#888888] transition hover:text-[#222222]"
                            >
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Login;
