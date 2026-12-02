
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldAlert,
    Save,
    Info,
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import passwordEntryService from '../services/passwordEntryService';

function CreatePasswordEntry() {
    const navigate = useNavigate();
    const location = useLocation();

    const isOnboarding = location.state?.onboarding === true;

    const [formData, setFormData] = useState({
        title: isOnboarding ? 'Vaultify Account' : '',
        username: '',
        password: '',
        website_url: '',
        notes: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [confirmedFictional, setConfirmedFictional] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: '',
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrors({});
        setErrorMessage('');

        if (!confirmedFictional) {
            setErrorMessage(
                'Please confirm that you are using fictional demonstration credentials.'
            );
            return;
        }

        try {
            setLoading(true);

            await passwordEntryService.create({
                ...formData,
                website_url: formData.website_url.trim() || null,
                notes: formData.notes.trim() || null,
            });

            if (isOnboarding) {
                navigate('/dashboard', {
                    replace: true,
                    state: {
                        successMessage: 'Your Vaultify demo account has been added to your vault.',
                    },
                });
            } else {
                navigate('/vault', {
                    replace: true,
                    state: {
                        successMessage: 'Demo vault entry created successfully.',
                    },
                });
            }
        } catch (err) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors || {});
                setErrorMessage('Please review the highlighted fields.');
            } else {
                setErrorMessage(
                    err.response?.data?.message ||
                    'Unable to save the vault entry. Please try again.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const inputClass = (field) =>
        `w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#777] ${
            errors[field]
                ? 'border-red-400'
                : 'border-[#E0E0E0]'
        }`;

    return (
        <div className="flex min-h-screen flex-col bg-[#F5F5F5] text-[#171717] md:flex-row">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="min-w-0 flex-1 px-6 py-10 md:px-12">
                <div className="mx-auto max-w-4xl">

                    {/* Header */}
                    <div className="mb-8">
                        <Link
                            to={isOnboarding ? '/dashboard' : '/vault'}
                            className="mb-4 inline-flex items-center gap-2 text-sm text-[#777] transition hover:text-black"
                        >
                            <ArrowLeft size={16} />
                            {isOnboarding
                                ? 'Back to Dashboard'
                                : 'Back to Password Vault'}
                        </Link>

                        <h1
                            className="text-3xl font-bold tracking-tight"
                            style={{ fontFamily: 'Audiowide, sans-serif' }}
                        >
                            {isOnboarding
                                ? 'Save Your Vaultify Account'
                                : 'Add New Entry'}
                        </h1>

                        <p className="mt-2 text-sm text-[#777]">
                            {isOnboarding
                                ? 'Start your Password Vault by adding your Vaultify demo account.'
                                : 'Add a fictional account to your simulated vault.'}
                        </p>
                    </div>

                    {/* Onboarding Guidance */}
                    {isOnboarding && (
                        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#D6D6D6] bg-white p-4">
                            <Info
                                size={21}
                                className="mt-0.5 shrink-0 text-[#777]"
                            />

                            <div>
                                <p className="text-sm font-semibold">
                                    Your First Vault Entry
                                </p>

                                <p className="mt-1 text-xs leading-relaxed text-[#777]">
                                    Enter the fictional username and password
                                    assigned to your Vaultify demonstration
                                    account. Once saved, you can add other
                                    fictional accounts to your vault.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Simulation Notice */}
                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#D6D6D6] bg-white p-4">
                        <ShieldAlert
                            size={21}
                            className="mt-0.5 shrink-0 text-[#777]"
                        />

                        <div>
                            <p className="text-sm font-semibold">
                                Educational Simulation
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-[#777]">
                                This is a password-manager simulation for
                                educational purposes. Enter fictional test
                                credentials only. Never use real passwords,
                                usernames, or personal account information.
                            </p>
                        </div>
                    </div>

                    {/* Form Card */}
                    <form
                        onSubmit={handleSubmit}
                        className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm md:p-8"
                    >
                        <div className="mb-7 flex items-center gap-3 border-b border-[#EEEEEE] pb-5">
                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F0F0F0]">
                                <LockKeyhole size={21} className="text-[#555]" />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Account Information
                                </h2>

                                <p className="mt-1 text-xs text-[#999]">
                                    All fields marked with * are required.
                                </p>
                            </div>
                        </div>

                        {errorMessage && (
                            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {errorMessage}
                            </div>
                        )}

                        <div className="space-y-5">

                            {/* Title */}
                            <div>
                                <label
                                    htmlFor="title"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Website or Service Name *
                                </label>

                                <input
                                    id="title"
                                    name="title"
                                    type="text"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="e.g. Demo Gmail Account"
                                    maxLength={255}
                                    required
                                    readOnly={isOnboarding}
                                    className={`${inputClass('title')} ${
                                        isOnboarding
                                            ? 'cursor-not-allowed bg-[#F5F5F5]'
                                            : ''
                                    }`}
                                />

                                {isOnboarding && (
                                    <p className="mt-1 text-xs text-[#999]">
                                        This title is set automatically for your first entry.
                                    </p>
                                )}

                                {errors.title && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.title[0]}
                                    </p>
                                )}
                            </div>

                            {/* Username */}
                            <div>
                                <label
                                    htmlFor="username"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Username or Email *
                                </label>

                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter your fictional demo username"
                                    maxLength={255}
                                    required
                                    autoComplete="off"
                                    className={inputClass('username')}
                                />

                                {errors.username && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.username[0]}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Demonstration Password *
                                </label>

                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your fictional demo password"
                                        maxLength={255}
                                        required
                                        autoComplete="new-password"
                                        className={`${inputClass('password')} pr-12`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#999] transition hover:text-black"
                                        title={showPassword ? 'Hide password' : 'Show password'}
                                    >
                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.password[0]}
                                    </p>
                                )}
                            </div>

                            {/* Website URL */}
                            <div>
                                <label
                                    htmlFor="website_url"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Website URL
                                    <span className="ml-2 text-xs font-normal text-[#999]">
                                        (Optional)
                                    </span>
                                </label>

                                <input
                                    id="website_url"
                                    name="website_url"
                                    type="url"
                                    value={formData.website_url}
                                    onChange={handleChange}
                                    placeholder="https://example.test"
                                    maxLength={255}
                                    className={inputClass('website_url')}
                                />

                                {errors.website_url && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.website_url[0]}
                                    </p>
                                )}
                            </div>

                            {/* Notes */}
                            <div>
                                <label
                                    htmlFor="notes"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Notes
                                    <span className="ml-2 text-xs font-normal text-[#999]">
                                        (Optional)
                                    </span>
                                </label>

                                <textarea
                                    id="notes"
                                    name="notes"
                                    value={formData.notes}
                                    onChange={handleChange}
                                    placeholder="Add additional demonstration notes..."
                                    rows={4}
                                    className={`${inputClass('notes')} resize-y`}
                                />

                                {errors.notes && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.notes[0]}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Fictional Credentials Confirmation */}
                        <label className="mt-7 flex cursor-pointer items-start gap-3 rounded-lg border border-[#E5E5E5] bg-[#F8F8F8] p-4">
                            <input
                                type="checkbox"
                                checked={confirmedFictional}
                                onChange={(e) => setConfirmedFictional(e.target.checked)}
                                className="mt-0.5 h-4 w-4 accent-[#171717]"
                            />

                            <span className="text-xs leading-relaxed text-[#666]">
                                I confirm that the information entered above
                                consists entirely of fictional demonstration
                                credentials and does not contain real account
                                passwords or personal information.
                            </span>
                        </label>

                        {/* Actions */}
                        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#EEEEEE] pt-6 sm:flex-row sm:justify-end">
                            <Link
                                to={isOnboarding ? '/dashboard' : '/vault'}
                                className="rounded-lg border border-[#DCDCDC] px-6 py-3 text-center text-sm font-semibold text-[#555] transition hover:bg-[#F5F5F5]"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={loading}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#333] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save size={17} />
                                {loading
                                    ? 'Saving Entry...'
                                    : isOnboarding
                                        ? 'Save Vaultify Account'
                                        : 'Save Entry'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}

export default CreatePasswordEntry;
