
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Trash2, Loader2, AlertTriangle } from "lucide-react";

import { deleteFavorite } from "@/app/lib/action/customer";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const FavoritDeleteModalPage = ({
  favoriteId,
}: {
  favoriteId: string;
}) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleDelete = async () => {
    try {
      setLoading(true);

      const result = await deleteFavorite(favoriteId);

      if (result.success) {
        toast.success("Favorite removed successfully!");
        setOpen(false);
        router.refresh();
      }
    } catch (error) {
      console.error("Delete Favorite Error:", error);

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
      <AlertDialogTrigger>
        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-100 md:w-full"
        >
          <Trash2 size={17} />
          Remove
        </button>
      </AlertDialogTrigger>

      <AlertDialogContent className="max-w-md rounded-2xl p-6">
        <AlertDialogHeader className="items-center text-center">
          <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle size={30} className="text-red-600" />
          </div>

          <AlertDialogTitle className="text-xl font-bold text-slate-900">
            Remove Favorite?
          </AlertDialogTitle>

          <AlertDialogDescription className="text-sm leading-6 text-slate-500">
            Are you sure you want to delete this equipment
            from your favorites? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-5 flex flex-row gap-3 sm:justify-center">
          <AlertDialogCancel
            disabled={loading}
            className="mt-0 flex-1 rounded-xl"
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            disabled={loading}
            onClick={(event) => {
              event.preventDefault();
              handleDelete();
            }}
            className="flex-1 rounded-xl bg-red-600 text-white hover:bg-red-700"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="mr-2 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 size={16} className="mr-2" />
                Delete
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default FavoritDeleteModalPage;
