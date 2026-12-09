
"use client";

import React, { useState } from "react";
import {
    PackagePlus,
    MapPin,
    DollarSign,
    Image as ImageIcon,
    User,
    FileText,
    Tag,
    Boxes,
    CalendarDays,
    Wrench,
    Loader2,
    Upload,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSession } from "@/app/lib/auth-client";
import { addEquipment } from "@/app/lib/action/equipemnets";

const categories = [
    "Construction Equipment",
    "Agricultural Equipment",
    "Power Tools",
    "Industrial Equipment",
    "Cleaning Equipment",
    "Gardening Equipment",
    "Vehicles & Transportation",
    "Other",
];

const AddEquipmentPage = () => {
    const { data: session } = useSession();
    const user = (session as {
        user: {
            id: string;
            name: string;
            email: string;
            image?: string | null;
        };
    } | null)?.user;

    const [loading, setLoading] = useState(false);
    const [imageError, setImageError] = useState(false);

    const [formData, setFormData] = useState({
        equipmentName: "",
        description: "",
        category: "",
        location: "",
        rentalPrice: 0,
        rentalType: "Daily",
        availableQuantity: 1,
        condition: "Good",
        brand: "",
        model: "",
        equipmentImage: "",
        rentalTerms: "",
        status: "Pending",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (name === "equipmentImage") {
            setImageError(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please login to add equipment");
            return;
        }

        if (
            !formData.equipmentName.trim() ||
            !formData.description.trim() ||
            !formData.category ||
            !formData.location.trim() ||
            !formData.rentalPrice ||
            !formData.availableQuantity ||
            !formData.equipmentImage.trim() ||
            !formData.rentalTerms.trim()
        ) {
            toast.error("Please fill in all required fields");
            return;
        }

        if (
            Number(formData.rentalPrice) <= 0 ||
            Number(formData.availableQuantity) <= 0
        ) {
            toast.error("Price and quantity must be greater than zero");
            return;
        }

        try {
            setLoading(true);

            const equipmentData = {
                ...formData,
                rentalPrice: Number(formData.rentalPrice),
                availableQuantity: Number(formData.availableQuantity),
                userId: user.id,
                userName: user.name,
                userEmail: user.email,
                userImage: user.image || "",
                createdAt: new Date().toISOString(),
            };
            const result = await addEquipment(equipmentData)
            console.log("Equipment Data:", result);

            if (result.insertedId) {
                toast.success("Equipment added successfully!");
            } else {
                toast.error(result.message || "Failed to add equipment!");
            }
            // TODO: Connect your backend POST API here.

        } catch (error) {
            console.error(error);
            toast.error("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

    const labelClass =
        "mb-2 block text-sm font-semibold text-slate-700";

    return (
        <div className="mx-auto max-w-5xl space-y-7">

            {/* Page Heading */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600">
                        <PackagePlus size={18} />
                        Equipment Management
                    </div>

                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                        Add New Equipment
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        List your equipment and start earning through rentals.
                    </p>
                </div>

                <span className="w-fit rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                    Status: Pending
                </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

                {/* Equipment Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <Wrench size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-900">
                                Equipment Information
                            </h2>
                            <p className="text-xs text-slate-500">
                                Basic details about your equipment
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className={labelClass}>Equipment Name *</label>
                            <input
                                name="equipmentName"
                                value={formData.equipmentName}
                                onChange={handleChange}
                                placeholder="e.g. JCB Excavator"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe your equipment, features and usage..."
                                rows={4}
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Brand</label>
                            <input
                                name="brand"
                                value={formData.brand}
                                onChange={handleChange}
                                placeholder="e.g. Caterpillar"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Model</label>
                            <input
                                name="model"
                                value={formData.model}
                                onChange={handleChange}
                                placeholder="e.g. CAT 320D"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Equipment Condition *</label>
                            <select
                                name="condition"
                                value={formData.condition}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="New">New</option>
                                <option value="Like New">Like New</option>
                                <option value="Good">Good</option>
                                <option value="Fair">Fair</option>
                                <option value="Used">Used</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Available Quantity *</label>
                            <input
                                type="number"
                                min="1"
                                name="availableQuantity"
                                value={formData.availableQuantity}
                                onChange={handleChange}
                                placeholder="e.g. 2"
                                className={inputClass}
                                required
                            />
                        </div>

                    </div>
                </section>

                {/* Rental Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <DollarSign size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-900">
                                Rental Information
                            </h2>
                            <p className="text-xs text-slate-500">
                                Set your rental price and availability
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className={labelClass}>Rental Price (৳) *</label>
                            <input
                                type="number"
                                min="1"
                                name="rentalPrice"
                                value={formData.rentalPrice}
                                onChange={handleChange}
                                placeholder="e.g. 2500"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Rental Type *</label>
                            <select
                                name="rentalType"
                                value={formData.rentalType}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="Daily">Daily</option>
                                <option value="Weekly">Weekly</option>
                                <option value="Monthly">Monthly</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>Location *</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                                <input
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. Dhaka, Bangladesh"
                                    className={`${inputClass} pl-11`}
                                    required
                                />
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>
                                Rental Terms and Conditions *
                            </label>
                            <textarea
                                name="rentalTerms"
                                value={formData.rentalTerms}
                                onChange={handleChange}
                                placeholder="Mention security deposit, delivery, damage policy, return rules..."
                                rows={4}
                                className={inputClass}
                                required
                            />
                        </div>

                    </div>
                </section>

                {/* Equipment Image */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <ImageIcon size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-900">
                                Equipment Image
                            </h2>
                            <p className="text-xs text-slate-500">
                                Provide a direct image URL
                            </p>
                        </div>
                    </div>

                    <label className={labelClass}>Image URL *</label>

                    <div className="relative">
                        <Upload className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                            type="url"
                            name="equipmentImage"
                            value={formData.equipmentImage}
                            onChange={handleChange}
                            placeholder="https://example.com/equipment.jpg"
                            className={`${inputClass} pl-11`}
                            required
                        />
                    </div>

                    {imageError && (
                        <p className="mt-3 text-sm text-red-500">
                            Unable to load image. Please provide a valid direct image URL.
                        </p>
                    )}
                </section>

                {/* Owner Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <User size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-slate-900">
                                Owner Information
                            </h2>
                            <p className="text-xs text-slate-500">
                                Your account information
                            </p>
                        </div>
                    </div>

                    {user ? (
                        <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                            <img
                                src={user.image || ""}
                                alt={user.name || "Owner"}
                                className="h-12 w-12 rounded-full border-2 border-white object-cover shadow"
                            />

                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold text-slate-900">
                                    {user.name}
                                </h3>
                                <p className="truncate text-sm text-slate-500">
                                    {user.email}
                                </p>
                                <span className="mt-1 inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold capitalize text-indigo-700">
                                    {user.role || "owner"}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-amber-600">
                            Please login to continue.
                        </p>
                    )}
                </section>

                {/* Submit */}
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading || !user}
                        className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <PackagePlus size={18} />
                                Add Equipment
                            </>
                        )}
                    </button>
                </div>

                <p className="text-center text-xs text-slate-400">
                    Your equipment will be submitted for admin approval.
                </p>

            </form>
        </div>
    );
};

export default AddEquipmentPage;
