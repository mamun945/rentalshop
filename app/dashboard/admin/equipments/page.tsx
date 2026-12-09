import AllEquipments from "@/app/components/dashboard/admin/AllEquipments";
import { getAllEquipments } from "@/app/lib/action/admin";


const AllEquipmentsPage = async () => {
  const allEquipments = await getAllEquipments();

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Manage Equipments
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage all equipment listings.
        </p>
      </div>

      <AllEquipments
        equipments={allEquipments || []}
      />
    </div>
  );
};

export default AllEquipmentsPage;