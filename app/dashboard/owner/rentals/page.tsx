
import { getOwnerRentals } from "@/app/lib/action/payment";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import Image from "next/image";
import {
  CalendarDays,
  Package,
  User,
  Mail,
  Phone,
  CreditCard,
  Clock,
  MapPin,
} from "lucide-react";

// Rental Type
interface OwnerRental {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  userId: string;
  userName: string;
  userEmail: string;
  startDate: string;
  endDate: string;
  duration: string;
  quantity: number;
  totalPrice: number;
  paymentStatus: "paid" | "pending" | string;
  bookingStatus: "approved" | "pending" | "rejected" | string;
  contactNumber?: string;
  deliveryAddress?: string;
  createdAt?: string;
}

// Date Format
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const OwnerRentalPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const ownerId = session?.user?.id;

  if (!ownerId) {
    return (
      <div className="py-20 text-center text-gray-500">
        Please login to view your rentals.
      </div>
    );
  }

  const rentalsEquipments: OwnerRental[] = await getOwnerRentals(ownerId);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-gray-900">
            Equipment Rentals
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your equipment rental bookings and customer information.
          </p>
        </div>

        {/* Rental Count */}
        <div className="mb-5 flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <Package className="h-5 w-5 text-indigo-600" />
            Total Rentals
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-600">
            {rentalsEquipments?.length || 0}
          </span>
        </div>

        {/* Rental Cards */}
        {rentalsEquipments?.length > 0 ? (
          <div className="space-y-4">
            {rentalsEquipments.map((rental) => (
              <div
                key={rental._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className="flex flex-col gap-5 p-4 lg:flex-row lg:items-center">

                  {/* Equipment Image & Name */}
                  <div className="flex items-center gap-3 lg:w-[220px] lg:shrink-0">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                      <Image
                        src={rental.equipmentImage || "/placeholder.png"}
                        alt={rental.equipmentName || "Equipment"}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-400">
                        EQUIPMENT
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-bold text-gray-900">
                        {rental.equipmentName}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        ID: {rental.equipmentId.slice(-8)}
                      </p>
                    </div>
                  </div>

                  {/* Customer Information */}
                  <div className="min-w-0 flex-1 border-t border-gray-100 pt-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Customer Information
                    </p>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                        <User className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                        <span className="truncate">
                          {rental.userName}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">
                          {rental.userEmail}
                        </span>
                      </div>

                      {rental.contactNumber && (
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          {rental.contactNumber}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Rental Duration */}
                  <div className="shrink-0 border-t border-gray-100 pt-3 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                      Rental Duration
                    </p>

                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CalendarDays className="h-4 w-4 text-indigo-500" />
                      <span>{formatDate(rental.startDate)}</span>
                    </div>

                    <div className="mt-1 pl-6 text-xs text-gray-400">
                      to {formatDate(rental.endDate)}
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                      {rental.duration}
                    </p>
                  </div>

                  {/* Quantity & Amount */}
                  <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-3 sm:justify-start lg:block lg:shrink-0 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Quantity
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-gray-800">
                        <Package className="h-4 w-4 text-indigo-500" />
                        {rental.quantity} Units
                      </p>
                    </div>

                    <div className="lg:mt-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Booking Amount
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-base font-bold text-indigo-600">
                        ৳{rental.totalPrice?.toLocaleString("en-BD")}
                      </p>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex flex-row items-center justify-between gap-4 border-t border-gray-100 pt-3 lg:w-[150px] lg:shrink-0 lg:flex-col lg:items-start lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div>
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Payment Status
                      </p>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          rental.paymentStatus?.toLowerCase() === "paid"
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {rental.paymentStatus}
                      </span>
                    </div>

                    <div>
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Booking Status
                      </p>

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          rental.bookingStatus?.toLowerCase() === "approved"
                            ? "bg-green-50 text-green-700"
                            : rental.bookingStatus?.toLowerCase() === "rejected" ||
                                rental.bookingStatus?.toLowerCase() === "reject"
                              ? "bg-red-50 text-red-600"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {rental.bookingStatus}
                      </span>
                    </div>
                  </div>

                </div>

                {/* Delivery Address */}
                {rental.deliveryAddress && (
                  <div className="flex items-center gap-2 border-t border-gray-100 bg-gray-50 px-4 py-2.5 text-xs text-gray-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    <span className="font-medium text-gray-700">
                      Delivery Address:
                    </span>
                    {rental.deliveryAddress}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-xl border border-gray-200 bg-white px-4 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
              <Clock className="h-8 w-8 text-indigo-500" />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-800">
              No Rentals Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              You do not have any equipment rental bookings yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OwnerRentalPage;
