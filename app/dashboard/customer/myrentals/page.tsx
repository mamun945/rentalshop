
import { getMyRentals } from "@/app/lib/action/customer";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";

import {
  CalendarDays,
  Clock,
  CreditCard,
  Mail,
  Package,
  UserRound,
} from "lucide-react";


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
const formatDate = (date: string) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "paid":
    case "confirmed":
    case "approved":
      return "bg-green-100 text-green-700";

    case "pending":
      return "bg-yellow-100 text-yellow-700";

    case "rejected":
    case "cancelled":
    case "failed":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
};

const MyRantalPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  if (!userId) return null;

  const rentalInfo = await getMyRentals(userId);
  console.log('rentalInfo',rentalInfo)
  // Handle both array and { success, data } response
const rentals: Rental[] = Array.isArray(rentalInfo)
  ? rentalInfo
  : rentalInfo?.data || [];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            My Rentals
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage and track all your equipment rental bookings.
          </p>
        </div>

        {/* Rental Count */}
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-indigo-100 p-3">
            <Package className="h-6 w-6 text-indigo-600" />
          </div>

          <div>
            <p className="text-xl font-bold text-gray-900">
              {rentals.length}
            </p>
            <p className="text-sm text-gray-500">
              Total Bookings
            </p>
          </div>
        </div>

        {/* Rental Cards */}
        {rentals.length > 0 ? (
          <div className="space-y-5">
            {rentals.map((rental: Rental) => (
              <div
                key={rental._id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col md:flex-row">

                  {/* Equipment Image */}
                  <div className="h-48 w-full shrink-0 bg-gray-100 md:h-auto md:w-52">
                    <img
                      src={rental.equipmentImage || "/placeholder.png"}
                      alt={rental.equipmentName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 p-5 md:p-6">

                    {/* Equipment Name & Status */}
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-indigo-600">
                          Rental Equipment
                        </p>

                        <h2 className="text-xl font-bold text-gray-900">
                          {rental.equipmentName}
                        </h2>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          rental.bookingStatus
                        )}`}
                      >
                        {rental.bookingStatus}
                      </span>
                    </div>

                    {/* Owner Information */}
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 rounded-xl bg-gray-50 p-3">
                      <div className="flex items-center gap-2">
                        <UserRound className="h-4 w-4 text-gray-500" />

                        <div>
                          <p className="text-xs text-gray-400">
                            Owner Name
                          </p>
                          <p className="text-sm font-semibold text-gray-800">
                            {rental.ownerName || "Not available"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-gray-500" />

                        <div>
                          <p className="text-xs text-gray-400">
                            Owner Email
                          </p>
                          <p className="break-all text-sm font-medium text-gray-700">
                            {rental.ownerEmail || "Not available"}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Rental Dates */}
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-2">
                          <CalendarDays className="h-5 w-5 text-blue-600" />
                        </div>

                        <div>
                          <p className="text-xs text-gray-400">
                            Rental Start Date
                          </p>
                          <p className="text-sm font-semibold text-gray-800">
                            {formatDate(rental.startDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-purple-50 p-2">
                          <CalendarDays className="h-5 w-5 text-purple-600" />
                        </div>

                        <div>
                          <p className="text-xs text-gray-400">
                            Rental End Date
                          </p>
                          <p className="text-sm font-semibold text-gray-800">
                            {formatDate(rental.endDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-orange-50 p-2">
                          <Clock className="h-5 w-5 text-orange-600" />
                        </div>

                        <div>
                          <p className="text-xs text-gray-400">
                            Booking Date
                          </p>
                          <p className="text-sm font-semibold text-gray-800">
                            {formatDate(rental.createdAt)}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Bottom Information */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-4">

                      {/* Total Amount */}
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-indigo-600" />

                        <div>
                          <p className="text-xs text-gray-400">
                            Total Amount
                          </p>

                          <p className="text-lg font-bold text-indigo-600">
                            ৳{Number(rental.totalPrice).toLocaleString("en-BD")}
                          </p>
                        </div>
                      </div>

                      {/* Payment Status */}
                      <div>
                        <p className="mb-1 text-xs text-gray-400">
                          Payment Status
                        </p>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            rental.paymentStatus
                          )}`}
                        >
                          {rental.paymentStatus}
                        </span>
                      </div>

                      {/* Booking Status */}
                      <div>
                        <p className="mb-1 text-xs text-gray-400">
                          Booking Status
                        </p>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            rental.bookingStatus
                          )}`}
                        >
                          {rental.bookingStatus}
                        </span>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
            <Package className="mx-auto h-14 w-14 text-gray-300" />

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              No Rentals Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              You have not booked any equipment yet.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyRantalPage;
