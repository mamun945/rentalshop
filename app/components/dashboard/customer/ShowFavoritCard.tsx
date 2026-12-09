
import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    Tag,
    Package,
    CalendarDays,
    Trash2,
    Eye,
    Heart,
    ShieldCheck,
} from "lucide-react";

import { getFavorites } from "@/app/lib/action/customer";
import FavoritDeleteModalPage from "./FavoritDeleteModal";

export interface FavoriteEquipment {
    _id: string;
    equipmentId: string;
    userId: string;
    equipmentData: {
        _id: string;
        equipmentName: string;
        description: string;
        category: string;
        location: string;
        rentalPrice: number;
        rentalType: string;
        availableQuantity: number;
        condition: string;
        brand: string;
        model: string;
        equipmentImage: string;
        rentalTerms: string;
        status: string;
        userId: string;
        userName: string;
        userEmail: string;
        userImage: string;
        createdAt: string;
        updatedAt: string;
    };
    createdAt: string;
}

const ShowFavoritCardPage = async ({
    userId,
}: {
    userId: string;
}) => {
    const fEquipments = await getFavorites(userId);

    if (!fEquipments || fEquipments.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
                    <Heart size={38} className="text-red-400" />
                </div>

                <h2 className="text-2xl font-bold text-slate-800">
                    No Favorite Equipment
                </h2>

                <p className="mt-2 max-w-md text-sm text-slate-500">
                    You have not added any equipment to your favorites yet.
                    Explore equipment and save your favorites here.
                </p>

                <Link
                    href="/"
                    className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                >
                    Explore Equipment
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                    My Favorite Equipment
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Your saved equipment is collected here for easy access.
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                    <Heart size={16} className="fill-current" />
                    {fEquipments.length} Saved Equipment
                </div>
            </div>

            {fEquipments.map((favorite: FavoriteEquipment) => {
                const equipment = favorite.equipmentData;
                const equipmentId = favorite.equipmentId;

                return (
                    <div
                        key={favorite._id.toString()}
                        className="group flex flex-col gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-lg md:flex-row md:items-center md:p-5"
                    >
                        {/* Equipment Image */}
                        <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 md:h-44 md:w-56">
                            {equipment.equipmentImage ? (
                                <Image
                                    src={equipment.equipmentImage}
                                    alt={equipment.equipmentName}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 224px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <Package size={45} className="text-slate-400" />
                                </div>
                            )}

                            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-indigo-600 shadow-sm">
                                {equipment.category}
                            </span>
                        </div>

                        {/* Equipment Information */}
                        <div className="min-w-0 flex-1 space-y-3">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 md:text-2xl">
                                    {equipment.equipmentName}
                                </h2>

                                <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                                    {equipment.description}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <MapPin size={17} className="shrink-0 text-indigo-500" />
                                    <span className="truncate">{equipment.location}</span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Tag size={17} className="shrink-0 text-indigo-500" />
                                    <span>
                                        ৳{equipment.rentalPrice}/{equipment.rentalType}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Package size={17} className="shrink-0 text-indigo-500" />
                                    <span>{equipment.availableQuantity} Available</span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <CalendarDays size={17} className="shrink-0 text-indigo-500" />
                                    <span>{equipment.condition}</span>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <ShieldCheck size={17} className="shrink-0 text-indigo-500" />
                                    <span>{equipment.brand}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                    {equipment.status}
                                </span>

                                <span className="text-xs text-slate-400">
                                    Model: {equipment.model}
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex shrink-0 flex-row gap-3 border-t border-slate-100 pt-4 md:w-40 md:flex-col md:border-l md:border-t-0 md:pl-5 md:pt-0">
                            <Link
                                href={`/dashboard/owner/my-equipment/${equipmentId}`}
                                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 md:w-full"
                            >
                                <Eye size={17} />
                                View Details
                            </Link>

                            <FavoritDeleteModalPage favoriteId={favorite._id} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default ShowFavoritCardPage;
