"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { Loader2, Trash2 } from "lucide-react";

import { userDelete } from "@/app/lib/action/admin";
import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Props = {
  userId: string;
  onDeleted: (userId: string) => void;
};

const UserDeletemodalPage = ({userId,onDeleted}:Props) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    try {
      setLoading(true);

      const result = await userDelete(userId);

      if (!result?.success) {
        throw new Error(result?.message || "User delete failed!");
      }

      // Parent table থেকে user remove
       onDeleted(userId)
      toast.success("User deleted successfully!");
      setOpen(false);

    } catch (error) {
      console.error("User Delete Error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong!"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {/* Delete Button */}
      <AlertDialogTrigger>
        <Button variant="destructive" size="icon" disabled={loading}>
            <Trash2 className="h-4 w-4" />
        </Button>
        </AlertDialogTrigger>

      {/* Confirmation Modal */}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you absolutely sure?
          </AlertDialogTitle>

          <AlertDialogDescription>
            Do you really want to delete this user?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          {/* Cancel Button */}
          <AlertDialogCancel disabled={loading}>
            Cancel
          </AlertDialogCancel>

          {/* Confirm Delete Button */}
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </>
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default UserDeletemodalPage;