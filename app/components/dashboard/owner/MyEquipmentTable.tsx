

import Link from "next/link";

import {
  Eye,
  Package,
  Search,
  Loader2,
} from "lucide-react";
import EditFromPage from "./EditFrom";
import DeleteFormPage from "./DeleteForm";

type Equipment = {
  _id: string;
  equipmentName: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  availableQuantity: number;
  status: string;
};

const MyEquipmentTable = ({
  equipments,
}: {
  equipments: Equipment[];
}) => {


  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Table Header */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            Equipment List
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Total {equipments.length} equipment listed
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600">
          <Package size={17} />
          My Listings
        </div>
      </div>

      {/* Table */}
      {equipments.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
          <div className="mb-4 rounded-full bg-indigo-50 p-5">
            <Package className="h-10 w-10 text-indigo-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">
            No Equipment Found
          </h3>
          <p className="mt-2 max-w-sm text-sm text-slate-500">
            You have not listed any equipment yet. Add your first equipment
            to get started.
          </p>
          <Link
            href="/dashboard/owner/add-equipment"
            className="mt-5 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Add Equipment
          </Link>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Equipment Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Rental Price</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {equipments.map((equipment) => (
                <tr
                  key={equipment._id}
                  className="transition hover:bg-indigo-50/40"
                >
                  {/* Equipment Name */}
                  <td className="px-6 py-5">
                    <div className="font-semibold text-slate-800">
                      {equipment.equipmentName}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      ID: {equipment._id.slice(-8)}
                    </p>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-5">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                      {equipment.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-5">
                    <p className="font-bold text-slate-800">
                      ৳{equipment.rentalPrice.toLocaleString("en-BD")}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      / {equipment.rentalType}
                    </p>
                  </td>

                  {/* Quantity */}
                  <td className="px-6 py-5">
                    <span className="font-semibold text-slate-700">
                      {equipment.availableQuantity}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">
                      Units
                    </span>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${equipment.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : equipment.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-700"
                        }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {equipment.status || "Pending"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-2">
                      {/* View */}
                      <Link
                        href={`/dashboard/owner/my-equipment/${equipment._id}`}
                        title="View Equipment"
                        className="rounded-lg border border-blue-100 bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={17} />
                      </Link>

                      {/* Edit Modal */}
                      <EditFromPage equipmentId={equipment._id} />

                      {/* Delete */}
                      <DeleteFormPage equipmentId={equipment._id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      {equipments.length > 0 && (
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-bold text-slate-700">
              {equipments.length}
            </span>{" "}
            equipment items
          </p>
        </div>
      )}
    </div>
  );
};

export default MyEquipmentTable;