
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Heart,
  MapPin,
  Tag,
  CalendarDays,
  Package,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react";

import { authClient } from "@/app/lib/auth-client";
import { EquipmentData } from "@/app/lib/type/type";
import { toast } from "react-toastify";

import {
  addFavorite,
  getFavorites,
} from "@/app/lib/action/customer";

// Favorite Button Props
interface FavoriteButtonProps {
  equipmentId: string;
  userId: string;
  isFavorite: boolean;
  onFavoriteAdded: (id: string) => void;
}

// Favorite Button
const FavoriteButton = ({
  equipmentId,
  userId,
  isFavorite,
  onFavoriteAdded,
}: FavoriteButtonProps) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleFavorite = async (): Promise<void> => {
    if (isFavorite || isLoading) return;

    try {
      setIsLoading(true);

      const result = await addFavorite(equipmentId, userId);

      if (result.success) {
        onFavoriteAdded(equipmentId);
        toast.success("Equipment added to favorites!");
      } else {
        toast.error(result.message || "Failed to add favorite!");
      }
    } catch (error) {
      console.error("Favorite Error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleFavorite}
      disabled={isLoading}
      aria-label="Add to favorites"
      className={`absolute bottom-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-all duration-300 ${
        isFavorite
          ? "bg-red-500 text-white"
          : "bg-white/95 text-slate-600 hover:text-red-500"
      } ${
        isLoading
          ? "cursor-not-allowed opacity-60"
          : "hover:scale-110"
      }`}
    >
      <Heart
        size={21}
        className={isFavorite ? "fill-current" : ""}
      />
    </button>
  );
};

// Approved Equipment Grid Props
interface ApprovedEquipmentGridProps {
  equipments: EquipmentData[];
}

// Approved Equipment Grid
const ApprovedEquipmentGrid = ({
  equipments,
}: ApprovedEquipmentGridProps) => {
  // Get logged-in user session
  const { data: session, isPending } = authClient.useSession();

  const currentUser = (session as
    | { user?: { id?: string; role?: string } }
    | null
    | undefined)?.user;

  const userId = currentUser?.id;

  // Check customer role
  const isCustomer = currentUser?.role === "customer";

  // Store favorite equipment IDs
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(
    new Set<string>()
  );

  // Get favorites from database
  useEffect(() => {
    if (!userId) {
      setFavoriteIds(new Set<string>());
      return;
    }

    const fetchFavorites = async (): Promise<void> => {
      try {
        const favorites = await getFavorites(userId);

        const ids = favorites.map(
          (favorite: { equipmentId: string }) =>
            String(favorite.equipmentId)
        );

        setFavoriteIds(new Set<string>(ids));
      } catch (error) {
        console.error("Fetch Favorites Error:", error);
      }
    };

    fetchFavorites();
  }, [userId]);

  // Update state after adding favorite
  const handleFavoriteAdded = (id: string): void => {
    setFavoriteIds(
      (prev) => new Set<string>([...prev, id])
    );
  };

  // Empty State
  if (!equipments.length) {
    return (
      <div className="rounded-2xl border border-dashed p-12 text-center">
        <Package className="mx-auto mb-4 h-12 w-12 text-slate-400" />

        <h2 className="text-xl font-bold text-slate-800">
          No Equipment Available
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Currently, there are no approved equipment listings.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {equipments.map((equipment) => {
        if (!equipment._id) return null;

        const isAvailable = (equipment.availableQuantity ?? 0) > 0;
        const equipmentId = equipment._id.toString();

        return (
          <div
            key={equipmentId}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {/* Equipment Image */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-100">
              {equipment.equipmentImage ? (
                <Image
                  src={equipment.equipmentImage}
                  alt={equipment.equipmentName ?? "Equipment"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package className="h-14 w-14 text-slate-400" />
                </div>
              )}

              {/* Category Badge */}
              <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-indigo-600 shadow">
                {equipment.category}
              </div>

              {/* Favorite Button - Only Customer */}
              {!isPending && isCustomer && userId && (
                <FavoriteButton
                  equipmentId={equipmentId}
                  userId={userId}
                  isFavorite={favoriteIds.has(equipmentId)}
                  onFavoriteAdded={handleFavoriteAdded}
                />
              )}

              {/* Approval Badge */}
              <div className="absolute right-3 top-2 flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                <CheckCircle2 size={13} />
                Approved
              </div>
            </div>

            {/* Card Content */}
            <div className="space-y-4 p-5">
              {/* Equipment Name & Location */}
              <div>
                <h2 className="line-clamp-1 text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600">
                  {equipment.equipmentName}
                </h2>

                <div className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin size={16} className="text-indigo-500" />
                  <span>{equipment.location}</span>
                </div>
              </div>

              {/* Rental Price */}
              <div className="flex items-center justify-between rounded-xl bg-indigo-50 p-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Rental Price
                  </p>

                  <p className="mt-1 text-2xl font-bold text-indigo-600">
                    ৳{equipment.rentalPrice}

                    <span className="ml-1 text-xs font-medium text-slate-500">
                      / {equipment.rentalType}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3 text-indigo-600">
                  <Tag size={22} />
                </div>
              </div>

              {/* Additional Information */}
              <div className="grid grid-cols-2 gap-3">
                {/* Rental Type */}
                <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3">
                  <CalendarDays
                    size={17}
                    className="shrink-0 text-slate-500"
                  />

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">
                      Rental Type
                    </p>

                    <p className="truncate text-sm font-semibold text-slate-700">
                      {equipment.rentalType}
                    </p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3">
                  <Package
                    size={17}
                    className="shrink-0 text-slate-500"
                  />

                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">
                      Quantity
                    </p>

                    <p className="text-sm font-semibold text-slate-700">
                      {equipment.availableQuantity}
                    </p>
                  </div>
                </div>
              </div>

              {/* Availability Status */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-medium text-slate-500">
                  Availability
                </span>

                {isAvailable ? (
                  <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                    <CheckCircle2 size={14} />
                    Available
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
                    <XCircle size={14} />
                    Unavailable
                  </span>
                )}
              </div>

              {/* View Details Button */}
              <Link
                href={`/dashboard/owner/my-equipment/${equipmentId}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                View Details
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApprovedEquipmentGrid;
