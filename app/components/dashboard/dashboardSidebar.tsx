
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import {
    ArrowLeft,
    PackagePlus,
    Package,
    ClipboardList,
    Heart,
    UserRound,
    Users,
    ShoppingBag,
    LayoutDashboard,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
} from "@/components/ui/sidebar";

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";

import { authClient } from "../../lib/auth-client";

export type Role = "customer" | "owner" | "admin";

export interface MenuItem {
    id: string;
    name: string;
    url: string;
    icon: LucideIcon;
}

export const menuItemsByRole: Record<Role, MenuItem[]> = {
    // Customer Dashboard
    customer: [
        {
            id: "my-rentals",
            name: "My Rentals",
            url: "/dashboard/customer/myrentals",
            icon: ShoppingBag,
        },
        {
            id: "favorites",
            name: "Favorites",
            url: "/dashboard/customer/favorites",
            icon: Heart,
        },
        {
            id: "profile",
            name: "My Profile",
            url: "/dashboard/customer/profile",
            icon: UserRound,
        },
    ],

    // Owner Dashboard
    owner: [
        {
            id: "add-equipment",
            name: "Add Equipment",
            url: "/dashboard/owner/add-equipment",
            icon: PackagePlus,
        },
        {
            id: "my-equipment",
            name: "My Equipment",
            url: "/dashboard/owner/my-equipment",
            icon: Package,
        },
        {
            id: "equipment-rentals",
            name: "My Equipment Rental",
            url: "/dashboard/owner/rentals",
            icon: ClipboardList,
        },
        {
            id: "profile",
            name: "My Profile",
            url: "/dashboard/owner/profile",
            icon: UserRound,
        },
    ],

    // Admin Dashboard
    admin: [
        {
            id: "all-users",
            name: "All Users",
            url: "/dashboard/admin/users",
            icon: Users,
        },
        {
            id: "all-equipment",
            name: "All Equipment",
            url: "/dashboard/admin/equipments",
            icon: Package,
        },
        {
            id: "all-rentals",
            name: "All Rentals",
            url: "/dashboard/admin/allrentals",
            icon: ClipboardList,
        },
        {
            id: "profile",
            name: "My Profile",
            url: "/dashboard/admin/profile",
            icon: UserRound,
        },
    ],
};

export function DashboardSidebar() {
    const { data: session, isPending } = authClient.useSession();
    const pathname = usePathname();

    const user = (
        session as
            | {
                  user?: {
                      role?: string;
                      name?: string | null;
                      image?: string | null;
                  };
              }
            | null
            | undefined
    )?.user;

    const role = (user?.role as Role) || "customer";

    const menuItems = menuItemsByRole[role] || menuItemsByRole.customer;

    const getInitials = (name?: string) => {
        return name?.trim()?.charAt(0)?.toUpperCase() || "U";
    };

    return (
        <Sidebar>
            {/* Sidebar Header */}
            {/* Sidebar Header */}
            <SidebarHeader className="border-b border-slate-200 px-4 pb-5 pt-25">
                {isPending ? (
                    <SidebarMenuSkeleton showIcon />
                ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-white p-3 shadow-sm">

                        {/* User Image */}
                        <div className="shrink-0">
                            {user?.image ? (
                                <img
                                    src={user.image}
                                    alt={user?.name || "User"}
                                    width={52}
                                    height={52}
                                    className="h-[52px] w-[52px] rounded-full border-[3px] border-white object-cover shadow-md ring-2 ring-indigo-200"
                                />
                            ) : (
                                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border-[3px] border-white bg-indigo-600 text-xl font-bold uppercase text-white shadow-md ring-2 ring-indigo-200">
                                    {user?.name?.charAt(0) || "U"}
                                </div>
                            )}
                        </div>

                        {/* User Information */}
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate text-sm font-bold text-slate-900">
                                {user?.name || "User"}
                            </h3>

                            <div className="mt-1">
                                <span className="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-1 text-[10px] font-bold capitalize tracking-wide text-indigo-700">
                                    {role} Account
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </SidebarHeader>

            {/* Sidebar Menu */}
            <SidebarContent className="px-2 py-4">
                <SidebarGroup>
                    <SidebarGroupLabel className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                        {role} Dashboard
                    </SidebarGroupLabel>

                    <SidebarGroupContent>
                        <SidebarMenu>
                            {isPending ? (
                                <>
                                    <SidebarMenuSkeleton showIcon />
                                    <SidebarMenuSkeleton showIcon />
                                    <SidebarMenuSkeleton showIcon />
                                    <SidebarMenuSkeleton showIcon />
                                </>
                            ) : (
                                menuItems.map((item) => {
                                    const Icon = item.icon;

                                    const isActive =
                                        pathname === item.url ||
                                        pathname.startsWith(item.url + "/");

                                    return (
                                        <SidebarMenuItem key={item.id}>
                                            <SidebarMenuButton
                                                render={<Link href={item.url} />}
                                                isActive={isActive}
                                                tooltip={item.name}
                                                className={`mb-1 h-11 rounded-lg px-3 transition-all ${isActive
                                                        ? "bg-indigo-600 font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 hover:text-white"
                                                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                                                    }`}
                                            >
                                                <Icon className="h-5 w-5" />
                                                <span>{item.name}</span>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    );
                                })
                            )}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            {/* Sidebar Footer */}
            <SidebarFooter className="border-t border-slate-200 p-3">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            render={<Link href="/" />}
                            tooltip="Back to website"
                            className="h-11 rounded-lg text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600"
                        >
                            <ArrowLeft className="h-5 w-5" />
                            <span>Back to Website</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}
