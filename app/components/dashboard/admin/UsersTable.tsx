"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import { Trash2, Loader2, Users } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import {  userRoleUpdate } from "@/app/lib/action/admin";
import UserDeletemodalPage from "./UserDeletemodal";

export type User = {
  _id: string;
  id?: string;
  name: string;
  email: string;
  image?: string;
  role: "customer" | "owner" | "admin";
  createdAt: string;
};

const UsersTable = ({ users }: { users: User[] }) => {
  const [userList, setUserList] = useState(users);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  // Change User Role
  const handleRoleChange = async (
  userId: string,
  role: User["role"]
) => {
  try {
    setLoadingId(userId);

    const result = await userRoleUpdate(userId, role);

    if (!result?.success) {
      throw new Error(result?.message || "Role update failed!");
    }

    // Update UI
    setUserList((prev) =>
      prev.map((user) =>
        user._id === userId
          ? { ...user, role }
          : user
      )
    );

    toast.success("User role updated successfully!");

  } catch (error) {
    console.error("Role Update Error:", error);

    toast.error(
      error instanceof Error
        ? error.message
        : "Something went wrong!"
    );

  } finally {
    setLoadingId(null);
  }
};


  const getRoleStyle = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "owner":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-green-100 text-green-700";
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h2 className="font-semibold text-slate-800">
            All Users
          </h2>
          <p className="text-sm text-slate-500">
            Total {userList.length} users
          </p>
        </div>

        <Users className="text-indigo-600" />
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50">
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Current Role</TableHead>
              <TableHead>Joined Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {userList.length > 0 ? (
              userList.map((user) => (
                <TableRow key={user._id}>
                  {/* User */}
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 overflow-hidden rounded-full bg-slate-100">
                        {user.image ? (
                          <Image
                            src={user.image}
                            alt={user.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center font-semibold text-indigo-600">
                            {user.name?.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <span className="font-medium text-slate-700">
                        {user.name}
                      </span>
                    </div>
                  </TableCell>

                  {/* Email */}
                  <TableCell className="text-slate-600">
                    {user.email}
                  </TableCell>

                  {/* Current Role */}
                  <TableCell>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getRoleStyle(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </TableCell>

                  {/* Joined Date */}
                  <TableCell className="text-slate-600">
                    {new Date(user.createdAt).toLocaleDateString(
                      "en-GB",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </TableCell>

                  {/* Action */}
                  <TableCell>
                    <div className="flex items-center justify-end gap-2">
                      <Select
                        value={user.role}
                        onValueChange={(value) =>
                          handleRoleChange(
                            user._id,
                            value as User["role"]
                          )
                        }
                        disabled={loadingId === user._id}
                      >
                        <SelectTrigger className="w-[115px]">
                          {loadingId === user._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <SelectValue placeholder="Change Role" />
                          )}
                        </SelectTrigger>

                        <SelectContent>
                          <SelectItem value="customer">
                            Customer
                          </SelectItem>
                          <SelectItem value="owner">
                            Owner
                          </SelectItem>
                          <SelectItem value="admin">
                            Admin
                          </SelectItem>
                        </SelectContent>
                      </Select>

                      <UserDeletemodalPage
                        userId={user._id}
                        onDeleted={(deletedUserId) => {
                            setUserList((prev) =>
                            prev.filter((item) => item._id !== deletedUserId)
                            );
                        }}
                        />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-slate-500"
                >
                  No users found!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default UsersTable;