
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Brand from '../components/Brand';

function Register() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrors({});
        setLoading(true);

        try {
            await register(formData);

            navigate('/login', {
                state: {
                    message: 'Registration successful! You may now log in.',
                },
            });
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else {
                setErrors({
                    general: ['Unable to register. Please try again.'],
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        'w-full rounded-lg border border-[#D5D5D5] bg-white px-4 py-3 text-[#222222] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#555555] focus:ring-2 focus:ring-[#E5E5E5]';

    return (
        <main className="min-h-screen bg-[#F5F5F5] p-4 sm:p-8">
            <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-xl">

                {/* Left Branding Panel */}
                <section className="hidden w-1/2 flex-col justify-between bg-[#242424] p-12 text-white md:flex">
                    <Brand
                        logoClassName="h-11 w-11 brightness-0 invert opacity-75"
                        textClassName="text-[#C0C0C0]"
                    />

                    <div className="max-w-md">
                        <h1
                            className="text-4xl leading-tight"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            Secure Your Digital Life.
                        </h1>

                        <p className="mt-5 text-base leading-7 text-[#BDBDBD]">
                            Create your Vaultify account and begin
                            developing better password management
                            and phishing awareness habits.
                        </p>
                    </div>

                    <p className="text-xs text-[#888888]">
                        VAULTIFY &copy; {new Date().getFullYear()}
                    </p>
                </section>

                {/* Right Registration Panel */}
                <section className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 md:w-1/2 md:px-14">
                    <div className="mx-auto w-full max-w-md">

                        {/* Mobile Branding */}
                        <div className="mb-8 md:hidden">
                            <Brand
                                logoClassName="h-11 w-11"
                                textClassName="text-[#171717]"
                            />
                        </div>

                        <div className="mb-8">
                            <h2
                                className="text-3xl text-[#171717]"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                Create Account
                            </h2>

                            <p className="mt-3 text-sm text-[#777777]">
                                Register to access the participant dashboard.
                            </p>
                        </div>

                        {errors.general && (
                            <div className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                {errors.general[0]}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-[#333333]"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    autoComplete="name"
                                    maxLength={255}
                                    required
                                    className={inputClass}
                                    placeholder="Your full name"
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.name[0]}
                                    </p>
                                )}
                            </div>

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
                                    maxLength={255}
                                    required
                                    className={inputClass}
                                    placeholder="you@example.com"
                                />

                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.email[0]}
                                    </p>
                                )}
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
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    className={inputClass}
                                    placeholder="At least 8 characters"
                                />

                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.password[0]}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="password_confirmation"
                                    className="mb-2 block text-sm font-medium text-[#333333]"
                                >
                                    Confirm Password
                                </label>

                                <input
                                    id="password_confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    minLength={8}
                                    required
                                    className={inputClass}
                                    placeholder="Re-enter your password"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-[#171717] px-4 py-3 font-semibold text-white transition hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? 'Registering...' : 'Create Account'}
                            </button>
                        </form>

                        <p className="mt-7 text-center text-sm text-[#777777]">
                            Already have an account?{' '}
                            <Link
                                to="/login"
                                className="font-semibold text-[#171717] underline decoration-[#AAAAAA] underline-offset-4 transition hover:text-[#666666]"
                            >
                                Log in
                            </Link>
                        </p>

                        <div className="mt-6 text-center">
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

export default Register;
