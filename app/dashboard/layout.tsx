
import React from "react";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { Separator } from "@/components/ui/separator";
// import { Toaster } from "@/components/ui/toast";

import { DashboardSidebar } from "../components/dashboard/dashboardSidebar";
import { ToastContainer } from "react-toastify";

const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />

      <SidebarInset className="min-w-0 bg-slate-50">

        {/* Dashboard Header */}
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6">
          <SidebarTrigger className="h-9 w-9 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600" />

          <Separator orientation="vertical" className="h-6" />

          <div>
            <h1 className="text-base font-bold text-slate-900 sm:text-lg">
              ShopRent Dashboard
            </h1>
            <p className="hidden text-xs text-slate-500 sm:block">
              Manage your equipment rental activities
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="min-h-[calc(100vh-4rem)] w-full min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </SidebarInset>

      <ToastContainer />
    </SidebarProvider>
  );
};

export default DashboardLayout;
