
import { Suspense } from "react";
import { connection } from "next/server";

import ApprovedEquipmentGrid from "../components/allequipments/ApprovedEquipmentGrid";
import { getAllEquipments } from "../lib/action/admin";
import { EquipmentData } from "../lib/type/type";

const AllEquipmentsContent = async () => {
  await connection();

  const allEquipments: EquipmentData[] = await getAllEquipments();

  const equipments = allEquipments.filter(
    (equipment) => equipment.status === "approved"
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-indigo-600">
            ShopRent Marketplace
          </p>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Explore Equipment
          </h1>

          <p className="mt-3 text-slate-500">
            Find and rent the equipment you need for your next project.
          </p>

          <p className="mt-4 text-sm font-medium text-slate-600">
            Total Approved Equipment: {equipments.length}
          </p>
        </div>

        {/* Equipment Cards */}
        <ApprovedEquipmentGrid equipments={equipments} />

      </div>
    </div>
  );
};

const AllEquipmentsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-lg font-medium text-indigo-600">
            Loading Equipment...
          </p>
        </div>
      }
    >
      <AllEquipmentsContent />
    </Suspense>
  );
};

export default AllEquipmentsPage;
