
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import {
  CheckCircle2,
  Package,
  ArrowRight,
  Home,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const PaymentSuccessContent = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl sm:p-10">

        {/* Success Icon */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2
            size={55}
            className="text-green-600"
          />
        </div>

        {/* Success Message */}
        <h1 className="mt-7 text-3xl font-extrabold text-slate-900">
          Payment Successful!
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          Thank you for booking with ShopRent.
          Your payment process has been completed successfully.
        </p>

        {/* Booking Information */}
        <div className="mt-7 rounded-2xl border border-green-100 bg-green-50 p-5 text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
              <Package className="text-green-600" size={23} />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Booking Received
              </h3>
              <p className="text-sm text-slate-500">
                Your booking is being processed.
              </p>
            </div>
          </div>

          {sessionId && (
            <div className="mt-4 border-t border-green-200 pt-3">
              <p className="text-xs font-medium text-slate-500">
                Payment Session ID
              </p>
              <p className="mt-1 break-all text-xs text-slate-700">
                {sessionId}
              </p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Button
            className="h-12 rounded-xl bg-indigo-600 font-bold hover:bg-indigo-700"
          >
            <Link href="/allequipments">
              My Dashboard
              <ArrowRight size={17} className="ml-2" />
            </Link>
          </Button>

          <Button
            variant="outline"
            className="h-12 rounded-xl font-bold"
          >
            <Link href="/">
              <Home size={17} className="mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Thank you for choosing ShopRent!
        </p>
      </div>
    </div>
  );
};

const PaymentSuccessPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <p className="text-lg font-medium text-indigo-600">
            Loading Payment Details...
          </p>
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
};

export default PaymentSuccessPage;
