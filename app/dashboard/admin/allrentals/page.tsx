
import AllRentalsClient from "@/app/components/dashboard/admin/AllRentalsClient";
import { getAllRentals } from "@/app/lib/action/admin";


const AllRentalsPage = async () => {
  const datas = await getAllRentals();

  const allRentalsInfo = Array.isArray(datas?.data)
    ? datas.data
    : [];

  return <AllRentalsClient rentals={allRentalsInfo} />;
};

export default AllRentalsPage;
