
"use client";

import { useMemo, useState } from "react";

import {
    CalendarDays,
    Package,
    Phone,
    MapPin,
    FileText,
    CreditCard,
    X,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-toastify";
import { paymentBook } from "@/app/lib/action/payment";



// Props Type
type BookEquipmentModalProps = {
    equipmentId?: string;
    equipmentName: string;
    rentalPrice: number | string;
    rentalType: string;
    availableQuantity: number;
    userRole: string;
    userId?: string;
    userEmail?: string;
    userName?:string;
    ownerName?:string;
    ownerEmail?:string;
};

// Form Data Type
export type FormDataType = {
    startDate: string;
    endDate: string;
    quantity: string;
    contactNumber: string;
    deliveryAddress: string;
    notes: string;
    userId?: string;
    equipmentId?: string;
    userEmail?: string;
    userName?:string;
    ownerName?:string;
    ownerEmail?:string;
};

const BookEquipmentModal = ({
    equipmentName,
    rentalPrice,
    rentalType,
    availableQuantity,
    userRole,
    userId,
    userEmail,
    equipmentId,
    userName,
    ownerName,
    ownerEmail
}: BookEquipmentModalProps) => {
    const [open, setOpen] = useState<boolean>(false);
    const [isPaying, setIsPaying] = useState(false);
    const [formData, setFormData] = useState<FormDataType>({
        startDate: "",
        endDate: "",
        quantity: "1",
        contactNumber: "",
        deliveryAddress: "",
        notes: "",
        userId,
        equipmentId,
        userEmail,
        ownerEmail,
        ownerName
    });

    const canBook = userRole === "customer";

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Calculate rental duration and total price
    const { duration, totalPrice } = useMemo(() => {
        if (!formData.startDate || !formData.endDate) {
            return { duration: 0, totalPrice: 0 };
        }

        const start = new Date(`${formData.startDate}T00:00:00`);
        const end = new Date(`${formData.endDate}T00:00:00`);

        if (end < start) {
            return { duration: 0, totalPrice: 0 };
        }

        // Include both start and end dates
        const days =
            Math.floor(
                (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
            ) + 1;

        let units = days;

        if (rentalType?.toLowerCase() === "weekly") {
            units = Math.ceil(days / 7);
        } else if (rentalType?.toLowerCase() === "monthly") {
            units = Math.ceil(days / 30);
        }

        const quantity = Number(formData.quantity) || 0;

        return {
            duration: units,
            totalPrice: Number(rentalPrice) * units * quantity,
        };
    }, [
        formData.startDate,
        formData.endDate,
        formData.quantity,
        rentalPrice,
        rentalType,
    ]);

    
const handlePay = async () => {
  if (!userId || !userEmail || !equipmentId) {
    toast.error("User or equipment information is missing.");
    return;
  }

  if (
    !formData.startDate ||
    !formData.endDate ||
    !formData.contactNumber.trim() ||
    !formData.deliveryAddress.trim()
  ) {
    toast.error("Please fill in all required fields.");
    return;
  }

  if (
    new Date(formData.endDate) < new Date(formData.startDate)
  ) {
    toast.error("End date cannot be before start date.");
    return;
  }

  const quantity = Number(formData.quantity);

  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > availableQuantity
  ) {
    toast.error("Please enter a valid equipment quantity.");
    return;
  }

  try {
    setIsPaying(true);

    const result = await paymentBook({
      userId,
      userName: userName ?? "",
      userEmail,
      equipmentId,
      startDate: formData.startDate,
      endDate: formData.endDate,
      quantity,
      contactNumber: formData.contactNumber.trim(),
      deliveryAddress: formData.deliveryAddress.trim(),
      notes: formData.notes.trim(),
      ownerName: ownerName ?? "",
      ownerEmail: ownerEmail ?? ""
    });

    if (!result.success) {
      toast.error(result.message || "Payment failed.");
      return;
    }

    if (!result.url) {
      toast.error("Stripe payment URL not found.");
      return;
    }

    window.location.href = result.url;

  } catch (error) {
    console.error("Booking payment error:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setIsPaying(false);
  }
};


    const handleClose = () => {
        setOpen(false);
    };

    return (
        <Dialog open={open && canBook} onOpenChange={(value) => {
            if (canBook) {
                setOpen(value);
            }
        }}>
            <DialogTrigger>
                <Button
                    disabled={!canBook}
                    className="w-full rounded-xl bg-indigo-600 py-6 text-base font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {canBook ? "Book Now" : "Booking Unavailable"}
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto rounded-2xl border-0 p-0">

                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-7 text-white">
                    <DialogHeader>
                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                            <CalendarDays size={25} />
                        </div>

                        <DialogTitle className="text-2xl font-bold text-white">
                            Book Equipment
                        </DialogTitle>

                        <DialogDescription className="text-indigo-100">
                            Complete the booking information for your rental.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="mt-5 rounded-xl border border-white/20 bg-white/10 p-4">
                        <p className="text-xs font-medium text-indigo-100">
                            Equipment Name
                        </p>

                        <h3 className="mt-1 text-lg font-bold text-white">
                            {equipmentName}
                        </h3>

                        <p className="mt-2 text-sm text-indigo-100">
                            ৳{Number(rentalPrice).toLocaleString("en-BD")} / {rentalType}
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="space-y-5 px-6 py-6">

                    {/* Rental Dates */}
                    <div>
                        <h3 className="mb-3 flex items-center gap-2 font-bold text-slate-800">
                            <CalendarDays size={18} className="text-indigo-600" />
                            Rental Duration
                        </h3>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label>Rental Start Date *</Label>

                                <Input
                                    type="date"
                                    name="startDate"
                                    value={formData.startDate}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={handleChange}
                                    className="h-11 rounded-xl"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Rental End Date *</Label>

                                <Input
                                    type="date"
                                    name="endDate"
                                    value={formData.endDate}
                                    min={
                                        formData.startDate ||
                                        new Date().toISOString().split("T")[0]
                                    }
                                    onChange={handleChange}
                                    className="h-11 rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Quantity */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <Package size={16} className="text-indigo-600" />
                            Required Quantity *
                        </Label>

                        <Input
                            type="number"
                            name="quantity"
                            min="1"
                            max={availableQuantity}
                            value={formData.quantity}
                            onChange={handleChange}
                            className="h-11 rounded-xl"
                        />

                        <p className="text-xs text-slate-500">
                            Available Quantity: {availableQuantity} Units
                        </p>
                    </div>

                    {/* Contact Number */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <Phone size={16} className="text-indigo-600" />
                            Contact Number *
                        </Label>

                        <Input
                            type="tel"
                            name="contactNumber"
                            placeholder="Enter your phone number"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            className="h-11 rounded-xl"
                        />
                    </div>

                    {/* Delivery Address */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <MapPin size={16} className="text-indigo-600" />
                            Delivery Address *
                        </Label>

                        <Textarea
                            name="deliveryAddress"
                            placeholder="Enter your complete delivery address"
                            value={formData.deliveryAddress}
                            onChange={handleChange}
                            className="min-h-20 resize-none rounded-xl"
                        />
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                            <FileText size={16} className="text-indigo-600" />
                            Additional Notes
                        </Label>

                        <Textarea
                            name="notes"
                            placeholder="Any additional instructions (optional)"
                            value={formData.notes}
                            onChange={handleChange}
                            className="min-h-20 resize-none rounded-xl"
                        />
                    </div>

                    {/* Total Price */}
                    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5">
                        <div className="mb-3 flex items-center justify-between text-sm text-slate-600">
                            <span>Rental Duration</span>

                            <span className="font-semibold text-slate-800">
                                {duration} {rentalType} unit(s)
                            </span>
                        </div>

                        <div className="mb-3 flex items-center justify-between text-sm text-slate-600">
                            <span>Required Quantity</span>

                            <span className="font-semibold text-slate-800">
                                {formData.quantity || 0} Units
                            </span>
                        </div>

                        <div className="border-t border-indigo-200 pt-3">
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-slate-800">
                                    Total Price
                                </span>

                                <span className="text-2xl font-extrabold text-indigo-700">
                                    ৳{totalPrice.toLocaleString("en-BD")}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <DialogFooter className="flex flex-row gap-3 sm:justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            className="flex-1 rounded-xl py-5 sm:flex-none"
                        >
                            <X size={16} className="mr-2" />
                            Close
                        </Button>

                        <Button
                        type="button"
                        onClick={handlePay}
                        disabled={isPaying}
                        className="flex-1 rounded-xl bg-indigo-600 py-5 font-bold text-white hover:bg-indigo-700 sm:flex-none"
                        >
                        <CreditCard size={17} className="mr-2" />
                        {isPaying ? "Processing..." : "Pay Now"}
                        </Button>
                    </DialogFooter>

                </div>
            </DialogContent>
        </Dialog>
    );
};

export default BookEquipmentModal;
