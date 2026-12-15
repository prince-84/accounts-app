"use client";

import React from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { formatDateDDMMYYYY } from "@/lib/utils";

interface FsInvoiceTemplateProps {
  invoice: any;
  company?: any;
}

export default function FsInvoiceTemplate({ invoice, company }: FsInvoiceTemplateProps) {
  const currency = invoice?.currency_code || company?.currency || company?.base_currency_code || "AED";
  const taxRate = Number(invoice?.tax_rate ?? company?.taxRate ?? company?.tax_rate ?? 5);
  const items = Array.isArray(invoice?.items) ? invoice.items : [];

  const subtotal = Number(invoice?.subtotal ?? 0);
  const taxAmount = Number(invoice?.tax_amount ?? 0);
  const totalAmount = Number(invoice?.total_amount ?? 0);

  const clientName = invoice?.customer?.name || "—";
  const propertyName = invoice?.property_name || "—";
  const unitNumber = invoice?.unit_number || "—";
  const clientTrn = invoice?.client_trn || invoice?.customer?.tax_number || "—";
  const invoiceDate = invoice?.invoice_date ? formatDateDDMMYYYY(invoice.invoice_date) : "—";

  // Clean up notes (strip internal discount/ACH lines if present, or show clean note)
  const rawNotes = invoice?.notes ? String(invoice.notes) : "";
  const cleanNotes = rawNotes
    .split("\n")
    .filter((line) => !line.startsWith("Corporate Discount:") && !line.includes("J.P. Morgan"))
    .join("\n")
    .trim();

  const formatAmt = (val: number) =>
    Number(val || 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  // Pad minimum 5 horizontal rows like the PDF specimen
  const minRows = Math.max(5, items.length);

  return (
    <div className="fs-invoice-sheet mx-auto w-full max-w-[820px] bg-white px-10 py-12 text-[#111827] shadow-sm border border-[#E2E8F0] print:border-0 print:shadow-none print:px-6 print:py-6">
      {/* TOP HEADER: FS Logo Left + Invoice # Right */}
      <div className="flex items-start justify-between gap-6">
        {/* FS REAL ESTATE ADVISORY Logo */}
        <div className="flex items-center gap-3.5 select-none">
          {/* Stylized FS Monogram SVG matching PDF */}
          <svg
            width="54"
            height="54"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="FS Real Estate Advisory"
          >
            <text
              x="4"
              y="43"
              fill="#9C8A6E"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="42"
              fontWeight="400"
              letterSpacing="-2"
            >
              F
            </text>
            <text
              x="21"
              y="55"
              fill="#9C8A6E"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="42"
              fontWeight="400"
              letterSpacing="-2"
            >
              S
            </text>
          </svg>

          <div className="flex flex-col">
            <span
              className="text-[22px] tracking-[0.22em] text-[#1F2937] font-normal leading-tight"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              REAL ESTATE
            </span>
            <div className="mt-1 flex items-center gap-2">
              <span className="h-[1px] flex-1 bg-[#9C8A6E]" />
              <span
                className="text-[11px] tracking-[0.36em] text-[#9C8A6E] uppercase"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                ADVISORY
              </span>
              <span className="h-[1px] flex-1 bg-[#9C8A6E]" />
            </div>
          </div>
        </div>

        {/* Right: Invoice Title + Number */}
        <div className="text-right">
          <h1 className="text-[42px] font-extrabold tracking-tight text-[#000000] leading-none">
            Invoice
          </h1>
          <p className="mt-2 text-base font-bold tracking-wide text-[#111827] font-mono">
            # {invoice?.invoice_number || "INV-000001"}
          </p>
        </div>
      </div>

      {/* BILL TO SECTION */}
      <div className="mt-12 max-w-[360px] space-y-2 text-[12px]">
        <h2 className="text-[13px] font-bold text-[#000000] mb-2.5">Bill To</h2>

        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[#1F2937] whitespace-nowrap">Client Name:</span>
          <span className="flex-1 border-b border-dashed border-[#6B7280] pb-0.5 font-semibold text-[#000000]">
            {clientName}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[#1F2937] whitespace-nowrap">Property:</span>
          <span className="flex-1 border-b border-dashed border-[#6B7280] pb-0.5 font-medium text-[#111827]">
            {propertyName}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[#1F2937] whitespace-nowrap">Unit Number:</span>
          <span className="flex-1 border-b border-dashed border-[#6B7280] pb-0.5 font-medium text-[#111827]">
            {unitNumber}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[#1F2937] whitespace-nowrap">Date:</span>
          <span className="flex-1 border-b border-dashed border-[#6B7280] pb-0.5 font-mono font-medium text-[#111827]">
            {invoiceDate}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="font-medium text-[#1F2937] whitespace-nowrap">TRN:</span>
          <span className="flex-1 border-b border-dashed border-[#6B7280] pb-0.5 font-mono font-medium text-[#111827]">
            {clientTrn}
          </span>
        </div>
      </div>

      {/* LINE ITEMS TABLE */}
      <div className="mt-12">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b-[1.5px] border-[#000000] text-[#000000]">
              <th className="w-10 py-3 pr-2 font-medium">#</th>
              <th className="py-3 pr-4 font-medium">Description</th>
              <th className="w-32 py-3 px-2 text-right font-medium">Amount({currency})</th>
              <th className="w-28 py-3 px-2 text-right font-medium">VAT {taxRate}%</th>
              <th className="w-32 py-3 pl-2 text-right font-medium">Total ({currency})</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: minRows }).map((_, idx) => {
              const item = items[idx];
              if (!item) {
                return (
                  <tr key={`empty-${idx}`} className="border-b-[1.5px] border-[#000000] h-10">
                    <td className="py-2.5 pr-2 text-[#9CA3AF]">&nbsp;</td>
                    <td className="py-2.5 pr-4">&nbsp;</td>
                    <td className="py-2.5 px-2">&nbsp;</td>
                    <td className="py-2.5 px-2">&nbsp;</td>
                    <td className="py-2.5 pl-2">&nbsp;</td>
                  </tr>
                );
              }

              const qty = Number(item.quantity ?? 1);
              const price = Number(item.unit_price ?? 0);
              const lineAmount = qty * price;
              const lineVat = Number(item.tax_amount ?? lineAmount * (taxRate / 100));
              const lineTotal = Number(item.total_amount ?? lineAmount + lineVat);

              return (
                <tr key={item.id || idx} className="border-b-[1.5px] border-[#000000]">
                  <td className="py-3 pr-2 font-mono text-[#111827]">{idx + 1}</td>
                  <td className="py-3 pr-4 font-medium text-[#000000]">
                    {item.description}
                    {qty > 1 ? (
                      <span className="ml-1.5 text-[11px] text-[#6B7280]">
                        ({qty} × {formatAmt(price)})
                      </span>
                    ) : null}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-[#111827]">
                    {formatAmt(lineAmount)}
                  </td>
                  <td className="py-3 px-2 text-right font-mono text-[#111827]">
                    {formatAmt(lineVat)}
                  </td>
                  <td className="py-3 pl-2 text-right font-mono font-semibold text-[#000000]">
                    {formatAmt(lineTotal)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* TOTALS SECTION (Right Aligned) */}
      <div className="mt-10 flex justify-end">
        <div className="w-[260px] space-y-2.5 text-[13px]">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-medium text-[#111827]">Subtotal:</span>
            <div className="flex flex-1 items-baseline justify-end gap-1.5 border-b border-dashed border-[#6B7280] pb-0.5 font-mono">
              <span className="font-semibold text-[#000000]">{formatAmt(subtotal)}</span>
              <span className="text-[12px] text-[#111827]">{currency}</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <span className="font-medium text-[#111827]">VAT {taxRate}%:</span>
            <div className="flex flex-1 items-baseline justify-end gap-1.5 border-b border-dashed border-[#6B7280] pb-0.5 font-mono">
              <span className="font-semibold text-[#000000]">{formatAmt(taxAmount)}</span>
              <span className="text-[12px] text-[#111827]">{currency}</span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-3 pt-1">
            <span className="font-bold text-[#000000]">Grand Total:</span>
            <div className="flex flex-1 items-baseline justify-end gap-1.5 border-b border-dashed border-[#6B7280] pb-0.5 font-mono">
              <span className="text-[14px] font-bold text-[#000000]">{formatAmt(totalAmount)}</span>
              <span className="text-[12px] font-bold text-[#000000]">{currency}</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <div className="mt-24 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-8 text-[11.5px] text-[#1F2937]">
        {/* Left: Notes & Contact Details */}
        <div className="space-y-4">
          <div>
            <p className="font-bold text-[#000000] text-[12px]">Notes</p>
            <p className="mt-1 text-[#1F2937] whitespace-pre-line">
              {cleanNotes || "Looking forward for your business."}
            </p>
          </div>

          <div className="space-y-1.5 pt-2 text-[11px] text-[#1F2937]">
            <div className="flex items-center gap-2">
              <Phone size={12} className="text-[#111827]" />
              <span>(+971) 50 848 4086</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={12} className="text-[#111827]" />
              <span>accounts@fsadvisory.ae</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe size={12} className="text-[#111827]" />
              <span>www.fsadvisory.ae</span>
            </div>
          </div>
        </div>

        {/* Right: Company Legal Name & Dubai Address */}
        <div className="text-right space-y-1">
          <p className="font-bold text-[12px] text-[#000000] uppercase">
            {company?.legalName || company?.legal_name || "FS ADVISORY FOR REAL ESTATE L.L.C"}
          </p>
          <p className="flex items-center justify-end gap-1 text-[#1F2937]">
            <span>Empire Heights, A-16, F-A-06,</span>
            <MapPin size={12} className="text-[#111827] shrink-0" />
          </p>
          <p className="text-[#1F2937]">Business Bay, Dubai UAE</p>
        </div>
      </div>
    </div>
  );
}
