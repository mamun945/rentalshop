import { Suspense } from "react";
import AllRentalsClient from "@/app/components/dashboard/admin/AllRentalsClient";
import { getAllRentals } from "@/app/lib/action/admin";
import { Skeleton } from "@/components/ui/skeleton";

async function AllRentalsData() {
  const datas = await getAllRentals();

  const allRentalsInfo = Array.isArray(datas?.data)
    ? datas.data
    : [];

  return <AllRentalsClient rentals={allRentalsInfo} />;
}

function AllRentalsSkeleton() {
  return (
    <div className="space-y-4 p-4">
      <Skeleton className="h-8 w-[250px]" />
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  );
}

const AllRentalsPage = () => {
  return (
    <Suspense fallback={<AllRentalsSkeleton />}>
      <AllRentalsData />
    </Suspense>
  );
};

export default AllRentalsPage;