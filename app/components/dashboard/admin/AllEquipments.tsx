
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Package,
  Tag,
  Layers,
  User,
  CheckCircle2,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { equipmentStatusUpdate } from "@/app/lib/action/admin";
import EditFromPage from "../owner/EditFrom";
import DeleteFormPage from "../owner/DeleteForm";

export type Equipment = {
  _id: string;
  equipmentName: string;
  equipmentImage: string;
  status: string;
  brand: string;
  category: string;
  location: string;
  model: string;
  rentalPrice: number;
  rentalType: string;
  availableQuantity: number;
  userName: string;
};

type Props = {
  equipments: Equipment[];
  onUpdate: (id: string, status: string) => void;
  onDelete: (id: string) => void;
};

type tStatus = "rejected" | "approved" | "pending";

const AllEquipments = ({
  equipments,
}: Props) => {
  const [selectedStatuses, setSelectedStatuses] = useState<
    Record<string, string>
  >({});

  const [loadingIds, setLoadingIds] = useState<string[]>([]);

  // Status color
  const getStatusColor = (status: string) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  // Handle Status Change
  const handleStatusChange = async (
    id: string,
    newStatus: tStatus
  ) => {
    const previousStatus =
      selectedStatuses[id] ||
      equipments.find((item) => item._id === id)?.status ||
      "pending";

    // Immediately update UI
    setSelectedStatuses((prev) => ({
      ...prev,
      [id]: newStatus,
    }));

    setLoadingIds((prev) => [...prev, id]);

    try {
      // Update MongoDB
      const result = await equipmentStatusUpdate(id, newStatus);

      if (!result.success) {
        // Rollback if update fails
        setSelectedStatuses((prev) => ({
          ...prev,
          [id]: previousStatus,
        }));

        console.error(result.message);
        return;
      }

      console.log("Status updated successfully");

    } catch (error) {
      // Rollback if error occurs
      setSelectedStatuses((prev) => ({
        ...prev,
        [id]: previousStatus,
      }));

      console.error("Status update failed:", error);

    } finally {
      setLoadingIds((prev) =>
        prev.filter((item) => item !== id)
      );
    }
  };

  // Empty State
  if (equipments.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <Package className="mx-auto h-12 w-12 text-gray-400" />

        <h2 className="mt-3 text-lg font-semibold">
          No Equipment Found
        </h2>

        <p className="text-sm text-gray-500">
          No equipment available right now.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {equipments.map((equipment) => {
        const status =
          selectedStatuses[equipment._id] ||
          equipment.status ||
          "pending";

        const isLoading = loadingIds.includes(equipment._id);

        return (
          <div
            key={equipment._id}
            className="rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md md:p-5"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center">

              {/* Equipment Information */}
              <div className="flex flex-1 flex-col gap-4 sm:flex-row">

                {/* Image */}
                <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:w-48">
                  {equipment.equipmentImage ? (
                    <Image
                      src={equipment.equipmentImage}
                      alt={equipment.equipmentName}
                      fill
                      sizes="192px"
                      className="object-cover"
                    />
                  ) : (
                    <Package className="m-auto h-12 w-12 text-gray-400" />
                  )}

                  {/* Status Badge */}
                  <Badge
                    className={`absolute left-2 top-2 capitalize ${getStatusColor(
                      status
                    )}`}
                  >
                    {status}
                  </Badge>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-3">

                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      {equipment.equipmentName}
                    </h2>

                    <p className="text-sm text-gray-500">
                      Listed by {equipment.userName}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 sm:grid-cols-3">

                    <p className="flex items-center gap-2">
                      <Tag size={16} className="text-green-600" />
                      {equipment.brand}
                    </p>

                    <p className="flex items-center gap-2">
                      <Layers size={16} className="text-green-600" />
                      {equipment.category}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={16} className="text-green-600" />
                      {equipment.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <Package size={16} className="text-green-600" />
                      {equipment.model}
                    </p>

                    <p className="flex items-center gap-2">
                      <User size={16} className="text-green-600" />
                      {equipment.userName}
                    </p>

                    <p className="flex items-center gap-2">
                      <Package size={16} className="text-green-600" />
                      Quantity: {equipment.availableQuantity}
                    </p>

                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-green-700">
                      ৳{equipment.rentalPrice}
                    </span>

                    <span className="text-sm text-gray-500">
                      / {equipment.rentalType}
                    </span>
                  </div>

                </div>
              </div>

              {/* Admin Actions */}
              <div className="flex w-full flex-col gap-3 border-t pt-4 lg:w-48 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">

                <p className="text-xs font-semibold uppercase text-gray-500">
                  Manage Equipment
                </p>

                {/* Status Select */}
                <Select
                  value={status}
                  onValueChange={(value) =>
                    handleStatusChange(
                      equipment._id,
                      value as tStatus
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="pending">
                      Pending
                    </SelectItem>

                    <SelectItem value="approved">
                      Approved
                    </SelectItem>

                    <SelectItem value="rejected">
                      Rejected
                    </SelectItem>
                  </SelectContent>
                </Select>

                {/* Update Button */}
               <EditFromPage equipmentId={equipment._id}></EditFromPage>

                {/* Delete Button */}
                <DeleteFormPage equipmentId={equipment._id}></DeleteFormPage>

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AllEquipments;
