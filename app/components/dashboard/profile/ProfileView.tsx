
"use client";

import { useState } from "react";
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  Camera,
} from "lucide-react";
import EditProfile from "./EditProfile";


type UserInfo = {
  id: string;
  name: string;
  email: string;
  image: string;
};

const ProfileView = ({ user }: { user: UserInfo }) => {
  const [profile, setProfile] = useState(user);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

      {/* Profile Banner */}
      <div className="relative h-48 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="absolute bottom-5 left-8 text-white">
          <p className="text-sm font-medium text-indigo-100">
            ShopRent Account
          </p>
          <h2 className="mt-1 text-2xl font-bold">
            Personal Profile
          </h2>
        </div>
      </div>

      {/* Profile Content */}
      <div className="px-6 pb-8 md:px-10">

        {/* Avatar */}
        <div className="-mt-16 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

          <div className="relative h-32 w-32 shrink-0">
            <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-white bg-indigo-100 shadow-lg">
              {profile.image ? (
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-indigo-600">
                  {profile.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            <div className="absolute bottom-1 right-1 rounded-full border-2 border-white bg-indigo-600 p-2 text-white">
              <Camera size={15} />
            </div>
          </div>

          <EditProfile
            user={profile}
            onUpdated={(updatedUser) =>
              setProfile((prev) => ({
                ...prev,
                ...updatedUser,
              }))
            }
          />
        </div>

        {/* User Name */}
        <div className="mt-5">
          <h2 className="text-2xl font-bold text-slate-900">
            {profile.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            ShopRent Member
          </p>
        </div>

        {/* Information Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          {/* Name */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:bg-indigo-50/40">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <User size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Full Name
              </p>
              <p className="mt-1 truncate font-semibold text-slate-800">
                {profile.name}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:bg-indigo-50/40">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
              <Mail size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Email Address
              </p>
              <p className="mt-1 truncate font-semibold text-slate-800">
                {profile.email}
              </p>
            </div>
          </div>

          {/* Account ID */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:bg-indigo-50/40">
            <div className="rounded-xl bg-green-100 p-3 text-green-600">
              <ShieldCheck size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Account Status
              </p>
              <p className="mt-1 font-semibold text-green-600">
                Active Account
              </p>
            </div>
          </div>

          {/* Member */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:bg-indigo-50/40">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <CalendarDays size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Member ID
              </p>
              <p className="mt-1 truncate font-semibold text-slate-800">
                {profile.id}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Information */}
        <div className="mt-8 rounded-2xl bg-indigo-50 p-5">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 shrink-0 text-indigo-600" size={22} />
            <div>
              <h3 className="font-bold text-indigo-900">
                Your Account, Your Control
              </h3>
              <p className="mt-1 text-sm leading-6 text-indigo-700">
                Keep your profile information updated so other
                ShopRent members can recognize you easily.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfileView;
