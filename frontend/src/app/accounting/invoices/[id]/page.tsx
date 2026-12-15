"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Printer } from "lucide-react";
import { useCompany } from "@/context/CompanyContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import FsInvoiceTemplate from "@/components/invoices/FsInvoiceTemplate";

export default function InvoiceDetailPage() {
  const params = useParams();
  const { activeCompany } = useCompany();
  const invoiceId = params.id as string;

  const [invoice, setInvoice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!invoiceId) return;
    setLoading(true);
    api
      .getInvoice(invoiceId)
      .then((res) => {
        if (res.success && res.data) {
          setInvoice(res.data);
        } else {
          setError("Invoice not found.");
        }
      })
      .catch((err) => {
        console.error("Error loading invoice:", err);
        setError(err.message || "Failed to load invoice.");
      })
      .finally(() => setLoading(false));
  }, [invoiceId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-xs text-[#64748B]">
        Loading invoice...
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 p-6 text-center space-y-3">
        <h2 className="text-base font-bold text-rose-800">Invoice Not Found</h2>
        <p className="text-xs text-rose-600">{error || "Unable to locate this invoice."}</p>
        <Link href="/accounting/invoices">
          <Button variant="outline" className="h-9 text-xs">
            Back to Invoices
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Action Toolbar (Hidden when printing) */}
      <div className="mx-auto flex max-w-[820px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/accounting/invoices">
          <Button
            variant="outline"
            className="h-9 rounded-md border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A] hover:bg-[#F8FAFC] inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={14} />
            Back to Invoices
          </Button>
        </Link>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
              invoice.status === "paid"
                ? "bg-emerald-50 text-[#16A34A] border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            {invoice.status}
          </span>

          <Button
            onClick={() => window.print()}
            className="h-9 rounded-md bg-[#2563EB] px-4 text-xs font-bold text-white hover:bg-[#1D4ED8] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer size={14} />
            Print / Save PDF
          </Button>
        </div>
      </div>

      {/* FS Real Estate Advisory Invoice Sheet */}
      <FsInvoiceTemplate invoice={invoice} company={invoice.company || activeCompany} />
    </div>
  );
}
