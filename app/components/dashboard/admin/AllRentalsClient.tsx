
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "react-toastify";

import {
  UserRound,
  Mail,
  Phone,
  Package,
  CalendarDays,
  CreditCard,
  Eye,
  MapPin,
} from "lucide-react";
import { getBookingStatus } from "@/app/lib/action/admin";

type Rental = {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  userId: string;
  userName: string;
  userEmail: string;
  startDate: string;
  endDate: string;
  duration: number;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  notes: string;
  rentalPrice: number;
  rentalType: string;
  totalPrice: number;
  paymentStatus: string;
  bookingStatus: string;
  createdAt: string;
  stripeSessionId: string;
};

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const formatDate = (date: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Payment status color
const paymentStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "paid":
      return "bg-green-50 text-green-700 border-green-200";

    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-200";

    default:
      return "bg-red-50 text-red-700 border-red-200";
  }
};

// Booking status color
const bookingStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "approved":
      return "bg-green-50 text-green-700 border-green-200";

    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-200";

    case "rejected":
      return "bg-red-50 text-red-700 border-red-200";

    default:
      return "bg-gray-100 text-gray-600 border-gray-200";
  }
};

const AllRentalsClient = ({ rentals }: { rentals: Rental[] }) => {
  const router = useRouter();

  const [loadingId, setLoadingId] = useState<string | null>(null);
  // Update booking status

const handleBookingStatus = async (
  rentalId: string,
  status: string
) => {
  try {
    setLoadingId(rentalId);

    const result = await getBookingStatus(rentalId, status);

    if (!result?.success) {
      throw new Error(
        result?.message || "Status update failed"
      );
    }

    toast.success("Booking status updated successfully");

    router.refresh();

  } catch (error) {
    console.error("Booking Status Update Error:", error);

    toast.error(
      error instanceof Error
        ? error.message
        : "Something went wrong"
    );

  } finally {
    setLoadingId(null);
  }
};


  return (
    <div className="min-h-screen bg-gray-50 px-3 py-6 md:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              All Rentals
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage customer bookings and rental payments.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-white px-4 py-2 shadow-sm">
            <Package className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-semibold text-gray-800">
              {rentals.length} Total Bookings
            </span>
          </div>
        </div>

        {/* Rental Cards */}
        {rentals.length > 0 ? (
          <div className="space-y-4">
            {rentals.map((rental) => (
              <div
                key={rental._id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md"
              >
                <div className="flex flex-col lg:flex-row">

                  {/* Equipment Image */}
                  <div className="relative h-44 w-full shrink-0 bg-gray-100 lg:h-auto lg:w-40">
                    {rental.equipmentImage ? (
                      <img
                        src={rental.equipmentImage}
                        alt={rental.equipmentName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package className="h-10 w-10 text-gray-300" />
                      </div>
                    )}
                  </div>

                  {/* Main Content */}
                  <div className="flex flex-1 flex-col justify-between gap-4 p-4">

                    {/* Top Section */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
                          Rental Equipment
                        </p>

                        <h2 className="mt-1 text-lg font-bold text-gray-900">
                          {rental.equipmentName}
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                          Booking ID: {rental._id}
                        </p>
                      </div>

                      <Link
                        href={`/dashboard/owner/my-equipment/${rental.equipmentId}`}
                        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
                      >
                        <Eye className="h-4 w-4" />
                        View Details
                      </Link>
                    </div>

                    {/* Information Grid */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                      {/* Customer Information */}
                      <div className="space-y-2">
                        <h3 className="flex items-center gap-2 text-xs font-bold text-gray-800">
                          <UserRound className="h-4 w-4 text-indigo-600" />
                          Customer Information
                        </h3>

                        <p className="text-sm font-semibold text-gray-700">
                          {rental.userName || "N/A"}
                        </p>

                        <p className="flex items-center gap-2 break-all text-xs text-gray-500">
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          {rental.userEmail || "N/A"}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-gray-500">
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          {rental.contactNumber || "N/A"}
                        </p>
                      </div>

                      {/* Owner Information */}
                      <div className="space-y-2">
                        <h3 className="flex items-center gap-2 text-xs font-bold text-gray-800">
                          <UserRound className="h-4 w-4 text-purple-600" />
                          Owner Information
                        </h3>

                        <p className="text-sm font-semibold text-gray-700">
                          {rental.ownerName || "N/A"}
                        </p>

                        <p className="flex items-center gap-2 break-all text-xs text-gray-500">
                          <Mail className="h-3.5 w-3.5 shrink-0" />
                          {rental.ownerEmail || "N/A"}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-gray-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          {rental.deliveryAddress || "N/A"}
                        </p>
                      </div>

                      {/* Rental Duration */}
                      <div className="space-y-2">
                        <h3 className="flex items-center gap-2 text-xs font-bold text-gray-800">
                          <CalendarDays className="h-4 w-4 text-blue-600" />
                          Rental Duration
                        </h3>

                        <div className="text-xs text-gray-500">
                          Start:{" "}
                          <span className="font-semibold text-gray-700">
                            {formatDate(rental.startDate)}
                          </span>
                        </div>

                        <div className="text-xs text-gray-500">
                          End:{" "}
                          <span className="font-semibold text-gray-700">
                            {formatDate(rental.endDate)}
                          </span>
                        </div>

                        <p className="text-xs text-gray-500">
                          Duration:{" "}
                          <span className="font-semibold text-gray-700">
                            {rental.duration} {rental.rentalType} unit(s)
                          </span>
                        </p>

                        <p className="text-xs text-gray-500">
                          Quantity:{" "}
                          <span className="font-semibold text-gray-700">
                            {rental.quantity}
                          </span>
                        </p>
                      </div>

                      {/* Booking Amount */}
                      <div className="space-y-2">
                        <h3 className="flex items-center gap-2 text-xs font-bold text-gray-800">
                          <CreditCard className="h-4 w-4 text-green-600" />
                          Booking Amount
                        </h3>

                        <p className="text-xl font-bold text-indigo-600">
                          ৳{Number(rental.totalPrice).toLocaleString("en-BD")}
                        </p>

                        <p className="text-xs text-gray-500">
                          ৳{Number(rental.rentalPrice).toLocaleString("en-BD")} / {rental.rentalType}
                        </p>

                        <p className="text-xs text-gray-500">
                          Booking Date: {formatDate(rental.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Status Section */}
                    <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-3">

                      {/* Payment Status */}
                      <span className="text-xs font-semibold text-gray-500">
                        Payment:
                      </span>

                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${paymentStyle(
                          rental.paymentStatus
                        )}`}
                      >
                        {rental.paymentStatus}
                      </span>

                      {/* Booking Status */}
                      <span className="ml-2 text-xs font-semibold text-gray-500">
                        Booking:
                      </span>

                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${bookingStyle(
                          rental.bookingStatus
                        )}`}
                      >
                        {rental.bookingStatus}
                      </span>

                      {/* Status Dropdown */}
                      <select
                        value={rental.bookingStatus}
                        disabled={loadingId === rental._id}
                        onChange={(e) =>
                          handleBookingStatus(rental._id, e.target.value)
                        }
                        className="ml-auto rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>

                      {loadingId === rental._id && (
                        <span className="text-xs text-indigo-600">
                          Updating...
                        </span>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <Package className="mx-auto h-12 w-12 text-gray-300" />

            <h2 className="mt-3 text-lg font-bold text-gray-800">
              No Rentals Found
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              No rental bookings are available.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllRentalsClient;
