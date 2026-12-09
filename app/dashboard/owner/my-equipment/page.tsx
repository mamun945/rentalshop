import MyEquipmentTable from "@/app/components/dashboard/owner/MyEquipmentTable";
import { getEquipment } from "@/app/lib/action/equipemnets";

const MyEquipmentsPage = async () => {
  const equipments = await getEquipment();

  // MongoDB ObjectId কে string-এ convert করা
  const formattedEquipments = equipments.map((equipment: string[]) => ({
    ...equipment,
    _id: equipment._id.toString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          My Equipment
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage and monitor all your listed equipment.
        </p>
      </div>

      <MyEquipmentTable equipments={formattedEquipments} />
    </div>
  );
};

export default MyEquipmentsPage;