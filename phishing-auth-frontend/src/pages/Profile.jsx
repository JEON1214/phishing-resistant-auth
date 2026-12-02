
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Phone,
    MapPin,
    Users,
    Save,
    ShieldCheck,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import userProfileService from '../services/userProfileService';

function Profile() {
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        contact_number: '',
        address: '',
        gender: '',
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await userProfileService.getProfile();
                const profile = response.data ?? response;

                setFormData({
                    contact_number: profile.contact_number ?? '',
                    address: profile.address ?? '',
                    gender: profile.gender ?? '',
                });
            } catch (error) {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to load your profile. Please try again.'
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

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

        setSuccessMessage('');
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setSaving(true);
        setErrors({});
        setErrorMessage('');
        setSuccessMessage('');

        try {
            const response = await userProfileService.updateProfile(formData);
            const profile = response.data ?? response;

            setFormData({
                contact_number: profile.contact_number ?? '',
                address: profile.address ?? '',
                gender: profile.gender ?? '',
            });

            setSuccessMessage(
                response.message ||
                'Your profile has been updated successfully.'
            );
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
                setErrorMessage('Please review the highlighted fields.');
            } else {
                setErrorMessage(
                    error.response?.data?.message ||
                    'Unable to update your profile. Please try again.'
                );
            }
        } finally {
            setSaving(false);
        }
    };

    const inputClass =
        'mt-2 w-full rounded-lg border border-[#E5E5E5] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#777777] focus:ring-2 focus:ring-[#171717]/5';

    const labelClass = 'text-sm font-semibold text-[#333333]';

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
                <div className="mx-auto w-full max-w-7xl">
                    <div className="mx-auto w-full max-w-7xl">

                        {/* Page Header */}
                        <div className="mb-8">
                            <Link
                                to="/dashboard"
                                className="mb-4 inline-block text-sm text-[#777777] transition hover:text-black"
                            >
                                ← Back to Dashboard
                            </Link>

                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E5E5E5]">
                                <UserRound size={24} />
                            </div>

                            <h1
                                className="text-3xl font-bold tracking-tight"
                                style={{ fontFamily: 'Audiowide, sans-serif' }}
                            >
                                My Profile
                            </h1>

                            <p className="mt-2 text-sm text-[#777777]">
                                Manage your account information and profile details.
                            </p>
                        </div>

                        {/* Account Information */}
                        <section className="mb-6 rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm md:p-8">
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold">
                                    Account Information
                                </h2>
                                <p className="mt-1 text-sm text-[#888888]">
                                    Your registered account details.
                                </p>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Full Name
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3">
                                        <UserRound
                                            size={18}
                                            className="shrink-0 text-[#888888]"
                                        />
                                        <span className="truncate text-sm text-[#555555]">
                                            {user?.name || 'Not available'}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Email Address
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3">
                                        <Mail
                                            size={18}
                                            className="shrink-0 text-[#888888]"
                                        />
                                        <span className="truncate text-sm text-[#555555]">
                                            {user?.email || 'Not available'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-4 text-xs text-[#999999]">
                                Name and email are managed through your account
                                registration details.
                            </p>
                        </section>

                        {/* Editable Profile */}
                        <section className="rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-sm md:p-8">
                            <div className="mb-6">
                                <h2 className="text-lg font-semibold">
                                    Profile Details
                                </h2>
                                <p className="mt-1 text-sm text-[#888888]">
                                    Update your personal profile information.
                                </p>
                            </div>

                            {errorMessage && (
                                <div className="mb-5 rounded-lg border border-[#D6D6D6] bg-[#F5F5F5] px-4 py-3 text-sm text-[#555555]">
                                    {errorMessage}
                                </div>
                            )}

                            {successMessage && (
                                <div className="mb-5 rounded-lg border border-[#D6D6D6] bg-[#F5F5F5] px-4 py-3 text-sm text-[#333333]">
                                    {successMessage}
                                </div>
                            )}

                            {loading ? (
                                <div className="py-12 text-center text-sm text-[#777777]">
                                    Loading profile...
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div className="space-y-6">

                                        {/* Contact Number */}
                                        <div>
                                            <label
                                                htmlFor="contact_number"
                                                className={labelClass}
                                            >
                                                Contact Number
                                            </label>

                                            <div className="relative">
                                                <Phone
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888888]"
                                                />

                                                <input
                                                    id="contact_number"
                                                    name="contact_number"
                                                    type="tel"
                                                    value={formData.contact_number}
                                                    onChange={handleChange}
                                                    placeholder="Enter your contact number"
                                                    className={`${inputClass} pl-11`}
                                                />
                                            </div>

                                            {renderError('contact_number')}
                                        </div>

                                        {/* Address */}
                                        <div>
                                            <label
                                                htmlFor="address"
                                                className={labelClass}
                                            >
                                                Address
                                            </label>

                                            <div className="relative">
                                                <MapPin
                                                    size={18}
                                                    className="absolute left-4 top-5 text-[#888888]"
                                                />

                                                <textarea
                                                    id="address"
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleChange}
                                                    placeholder="Enter your address"
                                                    rows={4}
                                                    className={`${inputClass} resize-y pl-11`}
                                                />
                                            </div>

                                            {renderError('address')}
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label
                                                htmlFor="gender"
                                                className={labelClass}
                                            >
                                                Gender
                                            </label>

                                            <div className="relative">
                                                <Users
                                                    size={18}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888888]"
                                                />

                                                <select
                                                    id="gender"
                                                    name="gender"
                                                    value={formData.gender}
                                                    onChange={handleChange}
                                                    className={`${inputClass} appearance-none pl-11`}
                                                >
                                                    <option value="">
                                                        Select gender
                                                    </option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                    <option value="Prefer not to say">
                                                        Prefer not to say
                                                    </option>
                                                </select>
                                            </div>

                                            {renderError('gender')}
                                        </div>
                                    </div>

                                    <div className="my-7 border-t border-[#E5E5E5]" />

                                    {/* Security Notice */}
                                    <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#E5E5E5] bg-[#F5F5F5] p-4">
                                        <ShieldCheck
                                            size={20}
                                            className="mt-0.5 shrink-0 text-[#666666]"
                                        />

                                        <p className="text-xs leading-relaxed text-[#777777]">
                                            Your profile is associated with your
                                            authenticated account. Only your own
                                            profile can be updated through this page.
                                            Use fictional information for classroom
                                            demonstrations.
                                        </p>
                                    </div>

                                    <div className="flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            <Save size={17} />
                                            {saving ? 'Saving...' : 'Save Changes'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Profile;
