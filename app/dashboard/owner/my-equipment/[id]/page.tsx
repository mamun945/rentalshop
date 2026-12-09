import { getSingleEquipment } from "@/app/lib/action/equipemnets";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  MapPin,
  Package,
  Tag,
  CalendarDays,
  ShieldCheck,
  Info,
  Wrench,
  Layers,
  UserRound,
  Clock,
  Pencil,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import BookEquipmentModal from "@/app/components/dashboard/customer/BookEquipmentModal";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

const MyEquipmentDetailsPage = async ({ params }: Props) => {
  const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
  })
  const user = session?.user
  if (!user) {
    redirect('/login')
  }
  const { id } = await params;
  const equipment = await getSingleEquipment(id);

  const {
    equipmentName,
    description,
    category,
    location,
    rentalPrice,
    rentalType,
    availableQuantity,
    condition,
    brand,
    model,
    equipmentImage,
    rentalTerms,
    status,
    userName,
    userEmail,
    userImage,
    createdAt,
  } = equipment;

  const statusStyle: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700 border-amber-200",
    Approved: "bg-green-100 text-green-700 border-green-200",
    Rejected: "bg-red-100 text-red-700 border-red-200",
  };

  const formattedDate = new Date(createdAt).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">

      {/* Top Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <BookEquipmentModal
          equipmentName={equipmentName}
          rentalPrice={rentalPrice}
          rentalType={rentalType}
          availableQuantity={availableQuantity}
          userRole={user.role}
          userId={user.id}
          equipmentId={id}
          userEmail={user.email}
          userName={user.name}
          ownerName={userName}
          ownerEmail={userEmail}
        />
      </div>

      {/* Main Details */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">

        {/* Left: Equipment Image */}
        <div className="space-y-5 lg:col-span-3">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[16/10] w-full bg-slate-100">
              {equipmentImage ? (
                <Image
                  src={equipmentImage}
                  alt={equipmentName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package size={60} className="text-slate-300" />
                </div>
              )}
            </div>

            <div className="absolute left-4 top-4">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold shadow-sm ${equipment.status === "approved"
                  ? "border-green-200 bg-green-100 text-green-700"
                  : equipment.status === "rejected"
                    ? "border-red-200 bg-red-100 text-red-700"
                    : "border-amber-200 bg-amber-100 text-amber-700"
                  }`}
              >
                <span className="h-2 w-2 rounded-full bg-current" />
                {equipment.status || "Pending"}
              </span>
            </div>

            <div className="absolute bottom-4 right-4">
              <span className="rounded-lg bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                {category}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Info size={20} />
              </div>
              <h2 className="text-lg font-bold text-slate-800">
                Equipment Description
              </h2>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {description || "No description available."}
            </p>
          </div>

          {/* Specifications */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex items-center gap-2">
              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Wrench size={20} />
              </div>
              <h2 className="text-lg font-bold text-slate-800">
                Equipment Specifications
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: "Brand", value: brand, icon: Tag },
                { label: "Model", value: model, icon: Layers },
                { label: "Category", value: category, icon: Package },
                { label: "Condition", value: condition, icon: ShieldCheck },
                { label: "Location", value: location, icon: MapPin },
                {
                  label: "Available Quantity",
                  value: `${availableQuantity} Units`,
                  icon: Package,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="rounded-lg bg-white p-2.5 text-indigo-600 shadow-sm">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 break-words text-sm font-bold text-slate-800">
                        {item.value || "Not specified"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rental Terms */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-7">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="text-amber-600" size={21} />
              <h2 className="text-lg font-bold text-slate-800">
                Rental Terms & Conditions
              </h2>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {rentalTerms || "No rental terms specified."}
            </p>
          </div>
        </div>

        {/* Right: Price & Owner */}
        <div className="space-y-5 lg:col-span-2">

          {/* Price Card */}
          <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
              <p className="text-sm font-medium text-indigo-100">
                Rental Price
              </p>

              <div className="mt-2 flex items-baseline gap-2">
                <h2 className="text-4xl font-extrabold">
                  ৳{Number(rentalPrice).toLocaleString("en-BD")}
                </h2>
                <span className="text-sm font-medium text-indigo-100">
                  / {rentalType}
                </span>
              </div>

              <p className="mt-2 text-xs text-indigo-100">
                Equipment rental pricing
              </p>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={17} />
                  Rental Type
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {rentalType}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <Package size={17} />
                  Available Units
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {availableQuantity}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <ShieldCheck size={17} />
                  Condition
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {condition}
                </span>
              </div>
            </div>
          </div>

          {/* Owner Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-slate-800">
              Owner Information
            </h2>

            <div className="flex items-center gap-4">
              {userImage ? (
                <Image
                  src={userImage}
                  alt={userName || "Owner"}
                  width={58}
                  height={58}
                  className="h-14 w-14 rounded-full border-2 border-indigo-100 object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <UserRound size={25} />
                </div>
              )}

              <div className="min-w-0">
                <h3 className="truncate font-bold text-slate-800">
                  {userName || "Equipment Owner"}
                </h3>
                <p className="mt-1 break-all text-xs text-slate-500">
                  {userEmail}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
                  <CheckCircle2 size={12} />
                  Equipment Owner
                </span>
              </div>
            </div>
          </div>

          {/* Listing Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-800">
              Listing Information
            </h2>

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">Listed On</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {formattedDate}
                </p>
              </div>

              <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                <Clock size={19} />
              </div>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-400">Equipment ID</p>
              <p className="mt-1 break-all text-xs font-medium text-slate-600">
                {id}
              </p>
            </div>
          </div>

          {/* Status Notice */}
          {status === "Pending" && (
            <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <AlertCircle
                size={20}
                className="mt-0.5 shrink-0 text-amber-600"
              />
              <div>
                <h3 className="text-sm font-bold text-amber-800">
                  Waiting for Approval
                </h3>
                <p className="mt-1 text-xs leading-5 text-amber-700">
                  Your equipment is currently under review. It will be
                  available for customers after admin approval.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyEquipmentDetailsPage;