
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  XCircle,
  CreditCard,
  ArrowLeft,
  Home,
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const PaymentCancelContent = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl sm:p-10">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
          <XCircle size={55} className="text-red-500" />
        </div>

        <h1 className="mt-7 text-3xl font-extrabold text-slate-900">
          Payment Cancelled!
        </h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          Your payment was not completed. Do not worry!
          Your booking has not been confirmed.
          You can try again whenever you are ready.
        </p>

        <div className="mt-7 rounded-2xl border border-red-100 bg-red-50 p-5 text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white">
              <CreditCard size={23} className="text-red-500" />
            </div>

            <div>
              <h3 className="font-bold text-slate-800">
                Payment Not Completed
              </h3>
              <p className="text-sm text-slate-500">
                No successful payment was recorded on this page.
              </p>
            </div>
          </div>

          {sessionId && (
            <div className="mt-4 border-t border-red-200 pt-3">
              <p className="text-xs font-medium text-slate-500">
                Payment Session ID
              </p>
              <p className="mt-1 break-all text-xs text-slate-700">
                {sessionId}
              </p>
            </div>
          )}
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <Button
            className="h-12 rounded-xl bg-indigo-600 font-bold hover:bg-indigo-700"
          >
            <Link href="/all-equipment">
              <ArrowLeft size={17} className="mr-2" />
              Try Again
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

        <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">
          <Headphones size={15} />
          Need help? Contact our support team.
        </div>

      </div>
    </div>
  );
};

const PaymentCancelPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          Loading...
        </div>
      }
    >
      <PaymentCancelContent />
    </Suspense>
  );
};

export default PaymentCancelPage;
