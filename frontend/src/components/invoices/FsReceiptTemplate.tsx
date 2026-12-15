"use client";

import React from "react";
import { formatDateDDMMYYYY } from "@/lib/utils";

interface FsReceiptTemplateProps {
  receipt: any;
  company?: any;
}

const ONES = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
  "Seventeen", "Eighteen", "Nineteen",
];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function convertBelowThousand(n: number): string {
  if (n === 0) return "";
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
  return ONES[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + convertBelowThousand(n % 100) : "");
}

function numberToCurrencyWords(amount: number, currencyCode = "AED"): string {
  if (isNaN(amount) || amount <= 0) return "Zero";
  const whole = Math.floor(amount);
  const fils = Math.round((amount - whole) * 100);

  const scales = ["", "Thousand", "Million", "Billion"];
  let num = whole;
  let scaleIdx = 0;
  let words = "";

  while (num > 0) {
    const chunk = num % 1000;
    if (chunk > 0) {
      const chunkWords = convertBelowThousand(chunk);
      words = chunkWords + (scales[scaleIdx] ? " " + scales[scaleIdx] : "") + (words ? " " + words : "");
    }
    num = Math.floor(num / 1000);
    scaleIdx++;
  }

  const majorUnit = currencyCode === "SAR" ? "Riyals" : currencyCode === "PKR" ? "Rupees" : "Dirhams";
  const minorUnit = currencyCode === "SAR" ? "Halalas" : currencyCode === "PKR" ? "Paisa" : "Fils";

  let result = `${words || "Zero"} ${majorUnit}`;
  if (fils > 0) {
    result += ` and ${convertBelowThousand(fils)} ${minorUnit}`;
  }
  return `${result} Only`;
}

export default function FsReceiptTemplate({ receipt, company }: FsReceiptTemplateProps) {
  const amount = Number(receipt?.amount ?? 0);
  const wholePart = Math.floor(amount).toLocaleString("en-US");
  const filsPart = String(Math.round((amount - Math.floor(amount)) * 100)).padStart(2, "0");
  const currency = receipt?.currency_code || company?.currency || company?.base_currency_code || "AED";

  const receiptNo = receipt?.receipt_number || "0001";
  const receiptDate = receipt?.receipt_date ? formatDateDDMMYYYY(receipt.receipt_date) : "—";
  const receivedFrom = receipt?.customer?.name || "—";
  const amountInWords = numberToCurrencyWords(amount, currency);

  const methodLabel =
    receipt?.payment_method === "cash"
      ? "Cash"
      : receipt?.payment_method === "cheque"
      ? `Cheque${receipt?.reference_number ? ` # ${receipt.reference_number}` : ""}`
      : receipt?.reference_number
      ? `Bank Transfer (${receipt.reference_number})`
      : "Bank Transfer";

  const bankName = receipt?.account?.name || "—";
  const beingText = receipt?.notes || "Payment received against invoice";

  return (
    <div className="relative mx-auto w-full max-w-[900px] overflow-hidden bg-white px-10 py-10 text-[#111827] shadow-sm border border-[#E2E8F0] print:border-0 print:shadow-none print:px-6 print:py-6">
      {/* Subtle Background Watermark matching PDF */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center opacity-[0.06] select-none">
        <div
          className="text-[130px] leading-none text-[#9C8A6E]"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          FS
        </div>
        <div
          className="mt-2 text-[38px] tracking-[0.35em] text-[#1F2937]"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          REAL ESTATE
        </div>
        <div
          className="mt-1 text-[18px] tracking-[0.55em] text-[#9C8A6E]"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          ADVISORY
        </div>
      </div>

      <div className="relative z-10">
        {/* TOP HEADER ROW */}
        <div className="flex items-start justify-between gap-4">
          {/* Left: FS REAL ESTATE ADVISORY Logo */}
          <div className="flex items-center gap-3 select-none">
            <svg
              width="52"
              height="52"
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
                className="text-[20px] tracking-[0.22em] text-[#1F2937] font-normal leading-tight"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                REAL ESTATE
              </span>
              <div className="mt-1 flex items-center gap-2">
                <span className="h-[1px] flex-1 bg-[#9C8A6E]" />
                <span
                  className="text-[10px] tracking-[0.36em] text-[#9C8A6E] uppercase"
                  style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                >
                  ADVISORY
                </span>
                <span className="h-[1px] flex-1 bg-[#9C8A6E]" />
              </div>
            </div>
          </div>

          {/* Right: Address */}
          <div className="text-right text-[12px] text-[#111827] leading-snug">
            <p>Empire Heights, A-16, F-A-06,</p>
            <p>Business Bay, Dubai UAE</p>
          </div>
        </div>

        {/* SECOND ROW: Amount Box (Left) | Bilingual Title (Center) | No. & Date (Right) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 items-start gap-4">
          {/* Left: Dhs. درهم | Fils فلس Box */}
          <div className="pt-1">
            <div className="inline-block">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#111827] px-1 mb-1 gap-4">
                <span>Dhs. درهم</span>
                <span>Fils فلس</span>
              </div>
              <div className="flex h-9 w-[155px] border border-[#111827] bg-white font-mono text-sm font-bold text-[#000000]">
                <div className="flex-1 flex items-center justify-center border-r border-[#111827] px-2">
                  {wholePart}
                </div>
                <div className="w-11 flex items-center justify-center px-1">
                  {filsPart}
                </div>
              </div>
            </div>
          </div>

          {/* Center: سند قبض / RECEIPT VOUCHER */}
          <div className="text-center">
            <p className="text-[28px] font-bold text-[#000000] leading-tight" dir="rtl">
              سـنـد قـبـض
            </p>
            <div className="mx-auto mt-0.5 h-[1.5px] w-44 bg-[#000000]" />
            <p
              className="mt-1.5 text-[15px] tracking-[0.22em] text-[#111827] uppercase"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              RECEIPT VOUCHER
            </p>
          </div>

          {/* Right: No. & Date */}
          <div className="text-right space-y-4 pt-1">
            <div className="flex items-baseline justify-end gap-3">
              <span className="text-[13px] italic font-serif text-[#111827]">No.</span>
              <span className="text-[20px] font-bold italic font-serif text-[#B91C1C]">
                {receiptNo}
              </span>
            </div>

            <div className="flex items-baseline justify-end gap-1.5 text-[12px]">
              <span className="font-serif text-[#111827]">Date</span>
              <span className="min-w-[110px] border-b border-dotted border-[#111827] pb-0.5 text-center font-mono font-semibold text-[#000000]">
                {receiptDate}
              </span>
              <span className="text-[#111827]" dir="rtl">التاريخ</span>
            </div>
          </div>
        </div>

        {/* BODY FORM LINES (Bilingual English + Dotted + Arabic) */}
        <div className="mt-8 space-y-5 text-[13px]">
          {/* Line 1: Received from */}
          <div className="flex items-baseline gap-2">
            <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
              Received from Mr./M/s.
            </span>
            <span className="flex-1 border-b border-dotted border-[#111827] pb-0.5 px-2 font-semibold text-[#000000]">
              {receivedFrom}
            </span>
            <span className="text-[12px] text-[#111827] whitespace-nowrap" dir="rtl">
              استلمنا من السيد / السادة
            </span>
          </div>

          {/* Line 2: The sum of Dirhams */}
          <div className="flex items-baseline gap-2">
            <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
              The sum of Dirhams
            </span>
            <span className="flex-1 border-b border-dotted border-[#111827] pb-0.5 px-2 font-medium text-[#000000]">
              {amountInWords}
            </span>
            <span className="text-[12px] text-[#111827] whitespace-nowrap" dir="rtl">
              مبلغ و قدره درهم
            </span>
          </div>

          {/* Line 3: By Cash / Cheque No. | Dated | Bank */}
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
              By Cash / Cheque No.
            </span>
            <span className="min-w-[140px] flex-1 border-b border-dotted border-[#111827] pb-0.5 px-2 font-medium text-[#000000]">
              {methodLabel}
            </span>

            <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
              Dated
            </span>
            <span className="min-w-[100px] border-b border-dotted border-[#111827] pb-0.5 px-2 text-center font-mono font-medium text-[#000000]">
              {receiptDate}
            </span>

            <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
              Bank
            </span>
            <span className="min-w-[140px] flex-1 border-b border-dotted border-[#111827] pb-0.5 px-2 font-medium text-[#000000]">
              {bankName}
            </span>
          </div>

          {/* Line 4: Being */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="font-serif italic font-semibold text-[#000000] whitespace-nowrap">
                Being
              </span>
              <span className="flex-1 border-b border-dotted border-[#111827] pb-0.5 px-2 font-medium text-[#000000]">
                {beingText}
              </span>
              <span className="text-[12px] text-[#111827] whitespace-nowrap" dir="rtl">
                وذلك عن
              </span>
            </div>
            <div className="border-b border-dotted border-[#111827] h-4" />
          </div>
        </div>

        {/* BOTTOM SIGNATURE & STAMP ROW */}
        <div className="mt-14 flex items-end justify-between gap-6">
          {/* Left: Approved By */}
          <div className="w-44 text-center">
            <div className="border-b border-dotted border-[#111827] h-8" />
            <p className="mt-1.5 font-serif text-[12px] text-[#111827]">Approved By</p>
          </div>

          {/* Right: Approved By + Official Blue Circular Stamp */}
          <div className="relative w-44 text-center">
            {/* Blue Circular Stamp matching PDF */}
            <svg
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 opacity-85"
              width="108"
              height="108"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="60" cy="60" r="54" stroke="#1E3A8A" strokeWidth="2.5" />
              <circle cx="60" cy="60" r="48" stroke="#1E3A8A" strokeWidth="1" strokeDasharray="2 2" />
              <defs>
                <path id="topArc" d="M 18,60 A 42,42 0 1,1 102,60" />
                <path id="bottomArc" d="M 16,65 A 44,44 0 0,0 104,65" />
              </defs>
              <text fill="#1E3A8A" fontSize="11" fontWeight="700" letterSpacing="2.5" fontFamily="serif">
                <textPath href="#topArc" startOffset="50%" textAnchor="middle">
                  ADVISORY
                </textPath>
              </text>
              <text fill="#1E3A8A" fontSize="11" fontWeight="700" letterSpacing="2" fontFamily="serif">
                <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
                  REAL ESTATE
                </textPath>
              </text>
              <circle cx="22" cy="60" r="2" fill="#1E3A8A" />
              <circle cx="98" cy="60" r="2" fill="#1E3A8A" />
              <text
                x="41"
                y="67"
                fill="#1E3A8A"
                fontFamily="Georgia, serif"
                fontSize="30"
                fontWeight="400"
              >
                F
              </text>
              <text
                x="55"
                y="76"
                fill="#1E3A8A"
                fontFamily="Georgia, serif"
                fontSize="30"
                fontWeight="400"
              >
                S
              </text>
            </svg>

            <div className="border-b border-dotted border-[#111827] h-8" />
            <p className="mt-1.5 font-serif text-[12px] text-[#111827]">Approved By</p>
          </div>
        </div>
      </div>
    </div>
  );
}
