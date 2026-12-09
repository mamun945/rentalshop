
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Wrench, Mail, User, Image, LockKeyhole, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "../../lib/auth-client";

type UserRole = "owner" | "customer";

const RegisterPage = () => {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [role, setRole] = useState<UserRole>("customer");

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasMinLength = password.length >= 6;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!name.trim() || !email.trim() || !photoURL.trim() || !password) {
            toast.error("Please fill in all fields!");
            return;
        }

        if (!hasUppercase) {
            toast.error("Password must contain an uppercase letter!");
            return;
        }

        if (!hasLowercase) {
            toast.error("Password must contain a lowercase letter!");
            return;
        }

        if (!hasMinLength) {
            toast.error("Password must be at least 6 characters long!");
            return;
        }

        try {
            const url = new URL(photoURL.trim());

            if (!["http:", "https:"].includes(url.protocol)) {
                toast.error("Please enter a valid image URL!");
                return;
            }
        } catch {
            toast.error("Please enter a valid image URL!");
            return;
        }

        try {
            setLoading(true);

            const { data, error } = await authClient.signUp.email({
                name: name.trim(),
                email: email.trim(),
                password,
                image: photoURL.trim(),
                role,
            });

            if (error) {
                toast.error(error.message || "Registration failed!");
                return;
            }

            toast.success("Registration successful!");

            const { error: signOutError } = await authClient.signOut({});

            if (signOutError) {
                console.log("SignOut Error:", signOutError);
                return;
            }

            router.push("/login");
            router.refresh();

        } catch (error) {
            console.error(error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Something went wrong!"
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

    return (
        <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

            <div className="w-full max-w-5xl">

                {/* Header */}
                <div className="mb-8 text-center">
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 shadow-lg shadow-indigo-500/30">
                        <Wrench className="h-7 w-7 text-white" />
                    </div>

                    <h1 className="text-3xl font-bold text-white">
                        Welcome to ShopRent
                    </h1>

                    <p className="mt-2 text-slate-400">
                        Join our equipment rental marketplace today
                    </p>
                </div>

                {/* Register Card */}
                <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">

                    {/* Left Side */}
                    <div className="relative hidden md:block">
                        <img
                            src="https://images.unsplash.com/photo-1780054984791-ef3f58ca753e"
                            alt="Equipment Rental"
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

                        <div className="absolute bottom-10 left-10 text-white">
                            <h2 className="text-4xl font-extrabold">
                                Rent. Earn. Grow.
                            </h2>
                            <p className="mt-3 max-w-sm text-indigo-100">
                                Your trusted equipment rental marketplace.
                                Find quality equipment or earn by renting yours.
                            </p>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="p-6 sm:p-10">

                        <div className="mb-7">
                            <h2 className="text-3xl font-bold text-slate-900">
                                Create Account
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Fill in your information to get started.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Name */}
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                                    Full Name
                                </label>

                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        id="name"
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className={`${inputClass} pl-12`}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>

                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        id="email"
                                        type="email"
                                        placeholder="example@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={`${inputClass} pl-12`}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Profile Photo */}
                            <div className="space-y-2">
                                <label htmlFor="photo" className="text-sm font-semibold text-slate-700">
                                    Profile Photo URL
                                </label>

                                <div className="relative">
                                    <Image className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                                    <input
                                        id="photo"
                                        type="url"
                                        name="image"
                                        placeholder="https://example.com/photo.jpg"
                                        value={photoURL}
                                        onChange={(e) => setPhotoURL(e.target.value)}
                                        className={`${inputClass} pl-12`}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                                    Password
                                </label>

                                <div className="relative">
                                    <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={`${inputClass} pl-12 pr-12`}
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                <div className="space-y-1 pt-2 text-xs">
                                    <p className={hasMinLength ? "text-indigo-600" : "text-slate-500"}>
                                        {hasMinLength ? "✓" : "○"} At least 6 characters
                                    </p>
                                    <p className={hasUppercase ? "text-indigo-600" : "text-slate-500"}>
                                        {hasUppercase ? "✓" : "○"} One uppercase letter (A-Z)
                                    </p>
                                    <p className={hasLowercase ? "text-indigo-600" : "text-slate-500"}>
                                        {hasLowercase ? "✓" : "○"} One lowercase letter (a-z)
                                    </p>
                                </div>
                            </div>

                            {/* Select Role */}
                            <div className="space-y-2">
                                <label htmlFor="role" className="text-sm font-semibold text-slate-700">
                                    Select Your Role
                                </label>

                                <select
                                    id="role"
                                    value={role}
                                    onChange={(e) =>
                                        setRole(e.target.value as UserRole)
                                    }
                                    className={`${inputClass} bg-white`}
                                    required
                                >
                                    <option value="customer">Customer - Rent Equipment</option>
                                    <option value="owner">Owner - List Equipment</option>
                                </select>

                                <p className="text-xs text-slate-500">
                                    {role === "owner"
                                        ? "You can list your equipment and earn money."
                                        : "You can browse and rent available equipment."}
                                </p>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Creating Account...
                                    </>
                                ) : (
                                    <>
                                        Create Account
                                        <ArrowRight size={19} />
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Login Link */}
                        <p className="mt-7 text-center text-sm text-slate-500">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="font-bold text-indigo-600 transition hover:text-indigo-700 hover:underline"
                            >
                                Login
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="mt-7 text-center text-xs text-slate-500">
                    Secure authentication powered by Better Auth
                </p>
            </div>
        </main>
    );
};

export default RegisterPage;
