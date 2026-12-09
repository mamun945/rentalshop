
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Button } from "@/components/ui/button";
import { Trash2, Loader2, AlertTriangle } from "lucide-react";
import { toast } from "react-toastify";
import { deleteEquipment } from "@/app/lib/action/equipemnets";

const DeleteFormPage = ({
    equipmentId,
}: {
    equipmentId: string;
})=> {

    console.log('deleteform theke',equipmentId)
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        try {
            setDeleting(true);

            const result = await deleteEquipment(equipmentId);

            if (!result?.success) {
                throw new Error(
                    result?.message || "Failed to delete equipment!"
                );
            }

            toast.success("Equipment deleted successfully!");

            setOpen(false);
            router.refresh();

        } catch (error) {
            console.error(error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete equipment!"
            );

        } finally {
            setDeleting(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            {/* Delete Trigger */}
            <AlertDialogTrigger >
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    title="Delete Equipment"
                    className="h-9 w-9 border-red-100 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                >
                    <Trash2 size={17} />
                </Button>
            </AlertDialogTrigger>

            {/* Confirmation Modal */}
            <AlertDialogContent className="max-w-md rounded-2xl p-6">

                <AlertDialogHeader className="items-center text-center">

                    {/* Warning Icon */}
                    <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                        <AlertTriangle className="h-8 w-8 text-red-600" />
                    </div>

                    <AlertDialogTitle className="text-xl font-bold text-slate-800">
                        Delete Equipment?
                    </AlertDialogTitle>

                    <AlertDialogDescription className="text-sm leading-6 text-slate-500">
                        Are you sure you want to delete this equipment?
                        This action cannot be undone. All information
                        related to this equipment may be permanently removed.
                    </AlertDialogDescription>

                </AlertDialogHeader>

                {/* Modal Buttons */}
                <AlertDialogFooter className="mt-4 flex-col gap-2 sm:flex-row">

                    {/* Cancel */}
                    <AlertDialogCancel
                        disabled={deleting}
                        className="mt-0 w-full sm:w-auto"
                    >
                        Cancel
                    </AlertDialogCancel>

                    {/* Confirm Delete */}
                    <Button
                        type="button"
                        onClick={handleDelete}
                        disabled={deleting}
                        className="w-full bg-red-600 text-white hover:bg-red-700 sm:w-auto"
                    >
                        {deleting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete Equipment
                            </>
                        )}
                    </Button>

                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default DeleteFormPage;
