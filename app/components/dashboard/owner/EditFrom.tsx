
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Pencil, Loader2, Save, Package } from "lucide-react";
import { toast } from "react-toastify";
import { getSingleEquipment, updateEquipment } from "@/app/lib/action/equipemnets";

type EquipmentForm = {
    equipmentName: string;
    description: string;
    category: string;
    location: string;
    rentalPrice: number;
    rentalType: string;
    availableQuantity: number;
    condition: string;
    brand: string;
    model: string;
    equipmentImage: string;
    rentalTerms: string;
};

const initialData: EquipmentForm = {
    equipmentName: "",
    description: "",
    category: "",
    location: "",
    rentalPrice: 0,
    rentalType: "Daily",
    availableQuantity: 0,
    condition: "Good",
    brand: "",
    model: "",
    equipmentImage: "",
    rentalTerms: "",
};

const EditFromPage = ({
    equipmentId,
}: {
    equipmentId: string;
}) => {
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [updating, setUpdating] = useState(false);

    const [formData, setFormData] =
        useState<EquipmentForm>(initialData);

    // Get Previous Equipment Data
    const handleOpen = async (value: boolean) => {
        setOpen(value);

        if (!value) return;

        try {
            setLoading(true);

            const equipmentInfo = await getSingleEquipment(equipmentId);

            if (!equipmentInfo) {
                toast.error("Equipment not found!");
                setOpen(false);
                return;
            }

            setFormData({
                equipmentName: equipmentInfo.equipmentName || "",
                description: equipmentInfo.description || "",
                category: equipmentInfo.category || "",
                location: equipmentInfo.location || "",
                rentalPrice: Number(equipmentInfo.rentalPrice) || 0,
                rentalType: equipmentInfo.rentalType || "Daily",
                availableQuantity:
                    Number(equipmentInfo.availableQuantity) || 0,
                condition: equipmentInfo.condition || "Good",
                brand: equipmentInfo.brand || "",
                model: equipmentInfo.model || "",
                equipmentImage: equipmentInfo.equipmentImage || "",
                rentalTerms: equipmentInfo.rentalTerms || "",
            });
        } catch (error) {
            console.error(error);
            toast.error("Failed to load equipment data!");
            setOpen(false);
        } finally {
            setLoading(false);
        }
    };

    // Handle Input Changes
    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "rentalPrice" || name === "availableQuantity"
                    ? Number(value)
                    : value,
        }));
    };

    // Update Equipment
    const handleUpdate = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        try {
            setUpdating(true);

            const result = await updateEquipment(equipmentId, formData);
            console.log('edit form',result)
            if (!result?.success) {
                throw new Error(result?.message || "Update failed!");
            }

            toast.success("Equipment updated successfully!");

            setOpen(false);
            router.refresh();

        } catch (error) {
            console.error(error);

            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update equipment!"
            );

        } finally {
            setUpdating(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={handleOpen}>
            <DialogTrigger >
                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    title="Edit Equipment"
                    className="h-9 w-9 border-indigo-100 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white"
                >
                    <Pencil size={17} />
                </Button>
            </DialogTrigger>

            <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-3xl">
                {/* Modal Header */}
                <div className="border-b bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-6 text-white">
                    <DialogHeader>
                        <div className="mb-2 flex items-center gap-2">
                            <div className="rounded-lg bg-white/20 p-2">
                                <Package size={22} />
                            </div>
                            <span className="text-sm font-medium text-indigo-100">
                                ShopRent Dashboard
                            </span>
                        </div>

                        <DialogTitle className="text-2xl font-bold text-white">
                            Edit Equipment
                        </DialogTitle>

                        <DialogDescription className="text-indigo-100">
                            Update your equipment information and rental details.
                        </DialogDescription>
                    </DialogHeader>
                </div>

                {loading ? (
                    <div className="flex min-h-72 flex-col items-center justify-center gap-3">
                        <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
                        <p className="text-sm text-slate-500">
                            Loading equipment information...
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleUpdate} className="space-y-6 p-6">
                        {/* Basic Information */}
                        <div>
                            <h3 className="mb-4 text-base font-bold text-slate-800">
                                Basic Information
                            </h3>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Equipment Name</Label>
                                    <Input
                                        name="equipmentName"
                                        value={formData.equipmentName}
                                        onChange={handleChange}
                                        placeholder="Equipment name"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Category</Label>
                                    <Input
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        placeholder="Category"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Brand</Label>
                                    <Input
                                        name="brand"
                                        value={formData.brand}
                                        onChange={handleChange}
                                        placeholder="Brand name"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Model</Label>
                                    <Input
                                        name="model"
                                        value={formData.model}
                                        onChange={handleChange}
                                        placeholder="Model name"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Location</Label>
                                    <Input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="Equipment location"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Equipment Condition</Label>
                                    <select
                                        name="condition"
                                        value={formData.condition}
                                        onChange={handleChange}
                                        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                    >
                                        <option value="Excellent">Excellent</option>
                                        <option value="Good">Good</option>
                                        <option value="Fair">Fair</option>
                                        <option value="Poor">Poor</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Write equipment description..."
                                rows={4}
                                required
                            />
                        </div>

                        {/* Rental Information */}
                        <div>
                            <h3 className="mb-4 text-base font-bold text-slate-800">
                                Rental Information
                            </h3>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label>Rental Price (৳)</Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        name="rentalPrice"
                                        value={formData.rentalPrice}
                                        onChange={handleChange}
                                        placeholder="Rental price"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Rental Type</Label>
                                    <select
                                        name="rentalType"
                                        value={formData.rentalType}
                                        onChange={handleChange}
                                        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                                    >
                                        <option value="Hourly">Hourly</option>
                                        <option value="Daily">Daily</option>
                                        <option value="Weekly">Weekly</option>
                                        <option value="Monthly">Monthly</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Available Quantity</Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        name="availableQuantity"
                                        value={formData.availableQuantity}
                                        onChange={handleChange}
                                        placeholder="Available quantity"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>Equipment Image URL</Label>
                                    <Input
                                        type="url"
                                        name="equipmentImage"
                                        value={formData.equipmentImage}
                                        onChange={handleChange}
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Rental Terms */}
                        <div className="space-y-2">
                            <Label>Rental Terms & Conditions</Label>
                            <Textarea
                                name="rentalTerms"
                                value={formData.rentalTerms}
                                onChange={handleChange}
                                placeholder="Write rental terms and conditions..."
                                rows={3}
                            />
                        </div>

                        {/* Image Preview */}
                        {formData.equipmentImage && (
                            <div className="space-y-2">
                                <Label>Equipment Image Preview</Label>
                                <img
                                    src={formData.equipmentImage}
                                    alt="Equipment preview"
                                    className="h-40 w-full rounded-xl border object-cover"
                                />
                            </div>
                        )}

                        {/* Footer Buttons */}
                        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setOpen(false)}
                                disabled={updating}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={updating}
                                className="bg-indigo-600 hover:bg-indigo-700"
                            >
                                {updating ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" />
                                        Update Equipment
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default EditFromPage;
