
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    Eye,
    EyeOff,
    LockKeyhole,
    ShieldAlert,
    Save,
} from 'lucide-react';

import Sidebar from '../components/Sidebar';
import passwordEntryService from '../services/passwordEntryService';

function EditPasswordEntry() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        username: '',
        password: '',
        website_url: '',
        notes: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [confirmedFictional, setConfirmedFictional] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const fetchEntry = async () => {
            try {
                const response = await passwordEntryService.getOne(id);
                const entry = response.data ?? response;

                setFormData({
                    title: entry.title ?? '',
                    username: entry.username ?? '',
                    password: entry.password ?? '',
                    website_url: entry.website_url ?? '',
                    notes: entry.notes ?? '',
                });
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to load this entry. It may have been deleted or may not belong to your account.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchEntry();
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: '',
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setErrors({});
        setErrorMessage('');

        if (!confirmedFictional) {
            setErrorMessage(
                'Please confirm that you are using fictional demonstration credentials only.'
            );
            return;
        }

        setSaving(true);

        try {
            await passwordEntryService.update(id, {
                ...formData,
                website_url: formData.website_url.trim() || null,
                notes: formData.notes.trim() || null,
            });

            navigate('/vault', {
                replace: true,
                state: {
                    successMessage: 'Demo vault entry updated successfully.',
                },
            });
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
                setErrorMessage('Please check the highlighted fields.');
            } else {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to update this entry. Please try again.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    const fieldClass =
        'mt-2 w-full rounded-lg border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#777777] focus:ring-2 focus:ring-[#171717]/5';

    const renderError = (field) =>
        errors[field] && (
            <p className="mt-1 text-xs text-red-600">
                {errors[field][0]}
            </p>
        );

    return (
        <div className="flex min-h-screen flex-col bg-[#F5F5F5] text-[#171717] md:flex-row">
            <Sidebar />

            <main className="min-w-0 flex-1 px-6 py-10 md:px-12">
                <div className="mx-auto max-w-3xl">
                    <Link
                        to="/vault"
                        className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#777777] transition hover:text-[#171717]"
                    >
                        <ArrowLeft size={17} />
                        Back to Password Vault
                    </Link>

                    <div className="mb-8">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5E5E5]">
                            <LockKeyhole size={23} />
                        </div>

                        <h1 className="text-3xl font-semibold tracking-tight">
                            Edit Entry
                        </h1>

                        <p className="mt-2 text-sm text-[#777777]">
                            Update the details of your demonstration vault entry.
                        </p>
                    </div>

                    <div className="mb-7 flex gap-3 rounded-xl border border-[#D8D8D8] bg-[#EEEEEE] p-4">
                        <ShieldAlert
                            size={21}
                            className="mt-0.5 shrink-0 text-[#555555]"
                        />
                        <div>
                            <p className="text-sm font-semibold">
                                Simulation Notice
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-[#666666]">
                                Vaultify is an educational phishing-awareness
                                simulation, not a real password manager. Use
                                fictional demonstration credentials only. Never
                                enter real passwords or personal account information.
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="rounded-xl border border-[#E5E5E5] bg-white p-8 text-center">
                            <p className="text-sm text-[#777777]">
                                Loading entry...
                            </p>
                        </div>
                    ) : errorMessage && !formData.title && !formData.username ? (
                        <div className="rounded-xl border border-red-200 bg-white p-6">
                            <p className="text-sm text-red-600">
                                {errorMessage}
                            </p>
                            <Link
                                to="/vault"
                                className="mt-4 inline-block text-sm font-semibold underline"
                            >
                                Return to Password Vault
                            </Link>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm md:p-8"
                        >
                            {errorMessage && (
                                <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                    {errorMessage}
                                </div>
                            )}

                            <div className="space-y-6">
                                <div>
                                    <label
                                        htmlFor="title"
                                        className="text-sm font-semibold"
                                    >
                                        Entry Title
                                    </label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Demo Social Media Account"
                                        className={fieldClass}
                                        required
                                    />
                                    {renderError('title')}
                                </div>

                                <div>
                                    <label
                                        htmlFor="username"
                                        className="text-sm font-semibold"
                                    >
                                        Username
                                    </label>
                                    <input
                                        id="username"
                                        name="username"
                                        type="text"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Enter a fictional username"
                                        className={fieldClass}
                                        required
                                    />
                                    {renderError('username')}
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="text-sm font-semibold"
                                    >
                                        Demonstration Password
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="password"
                                            name="password"
                                            type={showPassword ? 'text' : 'password'}
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter a fictional password"
                                            className={`${fieldClass} pr-12`}
                                            required
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword((previous) => !previous)
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#888888] transition hover:text-[#171717]"
                                            aria-label={
                                                showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                            }
                                        >
                                            {showPassword ? (
                                                <EyeOff size={18} />
                                            ) : (
                                                <Eye size={18} />
                                            )}
                                        </button>
                                    </div>
                                    {renderError('password')}
                                </div>

                                <div>
                                    <label
                                        htmlFor="website_url"
                                        className="text-sm font-semibold"
                                    >
                                        Website URL
                                        <span className="ml-2 font-normal text-[#999999]">
                                            Optional
                                        </span>
                                    </label>
                                    <input
                                        id="website_url"
                                        name="website_url"
                                        type="url"
                                        value={formData.website_url}
                                        onChange={handleChange}
                                        placeholder="https://example.com"
                                        className={fieldClass}
                                    />
                                    {renderError('website_url')}
                                </div>

                                <div>
                                    <label
                                        htmlFor="notes"
                                        className="text-sm font-semibold"
                                    >
                                        Notes
                                        <span className="ml-2 font-normal text-[#999999]">
                                            Optional
                                        </span>
                                    </label>
                                    <textarea
                                        id="notes"
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleChange}
                                        placeholder="Add notes for this demonstration entry..."
                                        rows={4}
                                        className={`${fieldClass} resize-y`}
                                    />
                                    {renderError('notes')}
                                </div>
                            </div>

                            <div className="my-7 border-t border-[#E5E5E5]" />

                            <label className="flex cursor-pointer items-start gap-3">
                                <input
                                    type="checkbox"
                                    checked={confirmedFictional}
                                    onChange={(event) =>
                                        setConfirmedFictional(event.target.checked)
                                    }
                                    className="mt-1 h-4 w-4 accent-[#171717]"
                                />
                                <span className="text-sm leading-relaxed text-[#666666]">
                                    I confirm that the information entered above
                                    consists entirely of fictional demonstration
                                    credentials and does not contain real account
                                    passwords or personal information.
                                </span>
                            </label>

                            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                <Link
                                    to="/vault"
                                    className="rounded-lg border border-[#D8D8D8] px-6 py-3 text-center text-sm font-semibold text-[#555555] transition hover:bg-[#F5F5F5]"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#242424] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#444444] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <Save size={17} />
                                    {saving ? 'Saving Changes...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </main>
        </div>
    );
}

export default EditPasswordEntry;
