
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LogOut, Menu, Wrench } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { authClient, useSession } from "@/app/lib/auth-client";

const Navbar = () => {
  const router = useRouter();

  const { data: session, isPending } = useSession();
  const user = (
    session as unknown as {
      user?: {
        role?: string;
        image?: string | null;
        name?: string | null;
        email?: string | null;
      };
    } | null
  )?.user;
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Equipment", href: "/allequipments" },
   ...(
  user
    ? [
        {
          name: "Dashboard",
          href:
            (user.role as string) === "admin"
              ? "/dashboard/admin/users"
              : user.role === "owner"
              ? "/dashboard/owner/add-equipment"
              : "/dashboard/customer/myrentals",
        },
      ]
    : []
),
  ];

  const handleSignOut = async () => {
  const result = await authClient.signOut({});
    router.push("/login");
    router.refresh();
  };

  const UserAvatar = () => (
    <Avatar className="h-10 w-10 border-2 border-indigo-100">
      <AvatarImage
        src={user?.image || ""}
        alt={user?.name || "User"}
      />
      <AvatarFallback className="bg-indigo-600 font-semibold text-white">
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </AvatarFallback>
    </Avatar>
  );

  const AuthButtons = () => {
    if (isPending) {
      return (
        <div className="flex items-center justify-center px-5">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
        </div>
      );
    }

    if (user) {
      return (
        <div className="flex items-center gap-3">
          <UserAvatar />
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="rounded-lg px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
        >
          Login
        </Link>

        <Link
          href="/register"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700"
        >
          Register
        </Link>
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <Wrench size={24} />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Shop<span className="text-indigo-600">Rent</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-indigo-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex">
          <AuthButtons/>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger>
              <button className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600">
                <Menu size={24} />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[280px]">
              <div className="mt-8 flex flex-col gap-6">

                {/* Mobile Logo */}
                <Link href="/" className="mb-2 text-xl font-bold text-slate-900">
                  Shop<span className="text-indigo-600">Rent</span>
                </Link>

                {/* Mobile Links */}
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="font-medium text-slate-700 transition hover:text-indigo-600"
                  >
                    {link.name}
                  </Link>
                ))}

                {/* Mobile Auth */}
                <div className="flex flex-col gap-3 border-t border-slate-200 pt-5">
                  {isPending ? (
                    <div className="flex justify-center py-3">
                      <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                    </div>
                  ) : user ? (
                    <>
                      <div className="flex items-center gap-3 rounded-lg bg-indigo-50 p-3">
                        {/* <UserAvatar /> */}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-900">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={handleSignOut}
                        className="flex items-center justify-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 font-semibold text-red-600 transition hover:bg-red-100"
                      >
                        <LogOut size={17} />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-center font-semibold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                      >
                        Login
                      </Link>

                      <Link
                        href="/register"
                        className="rounded-lg bg-indigo-600 px-4 py-2.5 text-center font-semibold text-white transition hover:bg-indigo-700"
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
