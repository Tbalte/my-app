"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MUNICIPALITIES = ["Los Angeles", "Santa Monica", "Long Beach"];

const CITATIONS = [
  {
    id: 1,
    title: "Expired Registration – Red Light Camera",
    ticket: "LA-2024-00912",
    date: "Nov 14, 2024",
    location: "Sepulveda & Victory",
    status: "OVERDUE",
    statusBg: "#FDECEC",
    statusColor: "#7A1C1C",
    amount: "$100.00",
    amountColor: "#D92D20",
    strikethrough: false,
  },
  {
    id: 2,
    title: "No Parking – Street Cleaning",
    ticket: "LA-2024-00912",
    date: "Nov 14, 2024",
    location: "Sepulveda & Victory",
    status: "UNPAID",
    statusBg: "#FFF6E0",
    statusColor: "#6B4F00",
    amount: "$100.00",
    amountColor: "#D92D20",
    strikethrough: false,
  },
  {
    id: 3,
    title: "Overtime Parking",
    ticket: "LA-2024-00912",
    date: "Nov 14, 2024",
    location: "Sepulveda & Victory",
    status: "RESOLVED",
    statusBg: "#ECFDF3",
    statusColor: "#065F46",
    amount: "$250.00",
    amountColor: "#94A3B8",
    strikethrough: true,
  },
];

function CitationCard({ citation }: { citation: (typeof CITATIONS)[0] }) {
  return (
    <div className="bg-white border border-[#CBD5E1] rounded-lg p-3">
      <div className="flex items-start gap-2">
        {/* Left: title */}
        <div className="flex-1 min-w-0">
          <p
            className="text-[#0F172A] leading-[18px]"
            style={{ fontSize: 14, fontWeight: 600 }}
          >
            {citation.title}
          </p>
        </div>

        {/* Right: chip + amount + expand */}
        <div className="flex items-start gap-0.5 shrink-0">
          <div className="flex flex-col items-end gap-1.5">
            <span
              className="px-1 rounded-full text-[11px] uppercase"
              style={{
                background: citation.statusBg,
                color: citation.statusColor,
                fontWeight: 600,
                letterSpacing: "0.013em",
                lineHeight: "18px",
              }}
            >
              {citation.status}
            </span>
            <span
              className="uppercase"
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: citation.amountColor,
                textDecoration: citation.strikethrough ? "line-through" : "none",
              }}
            >
              {citation.amount}
            </span>
          </div>
          <button className="p-[6px] rounded -mr-1.5 shrink-0">
            <Image
              src="/images/icon-expand.svg"
              width={20}
              height={20}
              alt=""
            />
          </button>
        </div>
      </div>

      {/* Ticket # | Date */}
      <div className="mt-2.5 flex items-center gap-2">
        <span style={{ fontSize: 12, color: "#334155" }}>{citation.ticket}</span>
        <div className="w-px h-3.5 bg-[#E2E8F0] shrink-0" />
        <span style={{ fontSize: 12, color: "#334155" }}>{citation.date}</span>
      </div>

      {/* Location */}
      <p className="mt-1.5" style={{ fontSize: 12, color: "#334155" }}>
        {citation.location}
      </p>
    </div>
  );
}

export default function BulkPaymentsPage() {
  const [activeTab, setActiveTab] = useState("Los Angeles");
  const router = useRouter();

  return (
    <div
      className="flex flex-col h-screen max-w-[375px] mx-auto"
      style={{ background: "#F4F7FB" }}
    >
      {/* ── Header ── */}
      <header
        className="shrink-0 bg-white flex items-center justify-between px-4"
        style={{ height: 56, borderBottom: "1px solid #E2E8F0" }}
      >
        <Image
          src="/images/logo.svg"
          alt="LetsDriveSafer"
          width={140}
          height={16}
          priority
        />
        <button
          className="flex items-center whitespace-nowrap"
          style={{
            height: 27,
            padding: "0 10px",
            fontSize: 14,
            fontWeight: 500,
            color: "#122B88",
            background: "#F9FAFB",
            border: "1px solid #CBD5E1",
            borderRadius: 4,
          }}
        >
          Find Another Ticket
        </button>
      </header>

      {/* ── Scrollable content ── */}
      <main className="flex-1 overflow-y-auto">
        {/* Critical Banner */}
        <div
          className="mx-4 mt-4 p-3 relative"
          style={{
            background: "#FDECEC",
            border: "1px solid #FCA5A5",
            borderRadius: 8,
          }}
        >
          <p style={{ fontSize: 14, fontWeight: 700, color: "#5A0000", lineHeight: "16px" }}>
            Your registration cannot be renewed
          </p>

          <div className="mt-2 flex flex-col gap-2">
            <span
              className="self-start px-1 rounded-full"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#7A1C1C",
                background: "#FAD1D1",
                letterSpacing: "0.013em",
                lineHeight: "18px",
              }}
            >
              2 municipalities have flags
            </span>
            <p style={{ fontSize: 12, color: "#000", lineHeight: "1.4" }}>
              Pay flags to renew your registration, or pay everything to clear
              your record.
            </p>
          </div>

          <Image
            src="/images/icon-info.svg"
            width={16}
            height={16}
            alt=""
            className="absolute bottom-3 right-3 opacity-50"
          />
        </div>

        {/* License row */}
        <div
          className="mt-3 bg-white flex items-center justify-between px-3"
          style={{ height: 56, borderBottom: "1px solid #E2E8F0" }}
        >
          <div className="flex flex-col justify-center">
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(71,85,105,0.7)",
                fontVariant: "small-caps",
                letterSpacing: "0.0417em",
                lineHeight: "20px",
              }}
            >
              license
            </span>
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "#1E293B",
                fontVariant: "small-caps",
              }}
            >
              7KSC578 • CALIFORNIA
            </span>
          </div>
          <button
            className="rounded flex items-center justify-center"
            style={{ padding: "6px 10px" }}
          >
            <Image
              src="/images/icon-chevron-license.svg"
              width={20}
              height={20}
              alt=""
            />
          </button>
        </div>

        {/* Overview row */}
        <div
          className="bg-white flex items-center justify-between px-3"
          style={{ height: 56, borderBottom: "1px solid #E2E8F0" }}
        >
          <div className="flex flex-col justify-center">
            <span
              style={{
                fontSize: 12,
                color: "rgba(71,85,105,0.7)",
                fontVariant: "small-caps",
                letterSpacing: "0.0417em",
                lineHeight: "20px",
              }}
            >
              overview
            </span>
            <div
              className="flex items-baseline gap-1"
              style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}
            >
              <span style={{ color: "rgba(71,85,105,0.7)" }}>flags</span>
              <span style={{ color: "#D92D20" }}>2</span>
              <span style={{ color: "#475569" }}>• total owed</span>
              <span style={{ color: "#0F172A" }}>$0,000.00</span>
            </div>
          </div>
          <button
            className="rounded flex items-center justify-center"
            style={{ padding: "6px 10px" }}
          >
            <Image
              src="/images/icon-chevron-overview.svg"
              width={20}
              height={20}
              alt=""
            />
          </button>
        </div>

        {/* Progress bar */}
        <div className="mt-5" style={{ margin: "20px 28px 0" }}>
          <p
            className="mb-2.5"
            style={{ fontSize: 12, color: "#475569", lineHeight: "16px" }}
          >
            1 of 3 flags cleared
          </p>
          <div className="flex gap-2" style={{ height: 6 }}>
            <div
              className="flex-1 rounded-full"
              style={{ background: "#16A34A" }}
            />
            <div
              className="flex-1 rounded-full"
              style={{ background: "rgba(148,163,184,0.2)" }}
            />
            <div
              className="flex-1 rounded-full"
              style={{ background: "rgba(148,163,184,0.2)" }}
            />
          </div>
        </div>

        {/* Divider */}
        <div
          className="mt-[22px]"
          style={{ borderBottom: "1px solid #E2E8F0" }}
        />

        {/* Municipalities header */}
        <div className="mx-4 mt-4 flex items-center gap-2.5">
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "rgba(71,85,105,0.7)",
              fontVariant: "small-caps",
            }}
          >
            municipalities
          </span>
          <span
            className="px-1 rounded-full"
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: "#1E293B",
              background: "#E2E8F0",
              lineHeight: "20px",
            }}
          >
            3
          </span>
        </div>

        {/* Municipality tabs */}
        <div className="mx-4 mt-[18px] flex justify-between gap-2">
          {MUNICIPALITIES.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="rounded-full whitespace-nowrap"
                style={{
                  height: 48,
                  padding: "0 12px",
                  fontSize: 14,
                  fontWeight: 500,
                  background: active ? "#FDECEC" : "#FFFFFF",
                  border: active
                    ? "1px solid #FCA5A5"
                    : "1px solid #CBD5E1",
                  color: active ? "#7A1C1C" : "#49454F",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* City section header */}
        <div
          className="mt-[15px]"
          style={{ borderTop: "1px solid #E2E8F0" }}
        />
        <div className="py-[15px]" style={{ background: "#F4F7FB" }}>
          <div className="mx-4 flex items-center justify-between">
            <h2 style={{ fontSize: 20, fontWeight: 600, color: "#0F172A" }}>
              {activeTab}
            </h2>
            <div className="flex items-center gap-2">
              <span
                className="rounded-full"
                style={{
                  padding: "3px 6px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  background: "#D92D20",
                  fontVariant: "small-caps",
                  letterSpacing: "0.011em",
                  lineHeight: "18px",
                }}
              >
                FLAGGED
              </span>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#1E293B",
                  letterSpacing: "0.01em",
                }}
              >
                $000.00
              </span>
              <Image
                src="/images/icon-info2.svg"
                width={16}
                height={16}
                alt="info"
              />
            </div>
          </div>
        </div>

        {/* City stats */}
        <div className="mx-4 mb-1 flex items-baseline gap-5">
          <div className="flex items-baseline gap-1">
            <span style={{ fontSize: 16, fontWeight: 600, color: "#D92D20" }}>
              2
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(71,85,105,0.7)",
                fontVariant: "small-caps",
              }}
            >
              OVERDUE
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span style={{ fontSize: 16, fontWeight: 600, color: "#C48A00" }}>
              2
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(71,85,105,0.7)",
                fontVariant: "small-caps",
              }}
            >
              Unpaid
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span style={{ fontSize: 16, fontWeight: 600, color: "#475569" }}>
              1
            </span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(71,85,105,0.7)",
                fontVariant: "small-caps",
              }}
            >
              resolved
            </span>
          </div>
        </div>

        {/* Citation cards */}
        <div className="mx-4 mt-4 pb-6 flex flex-col gap-4">
          {CITATIONS.map((citation) => (
            <CitationCard key={citation.id} citation={citation} />
          ))}
        </div>
      </main>

      {/* ── Sticky footer ── */}
      <footer
        className="shrink-0 bg-white flex items-center gap-4 px-4"
        style={{
          height: 76,
          boxShadow: "0px -1px 2px 0px rgba(0,0,0,0.2)",
        }}
      >
        <button
          onClick={() => router.push("/checkout")}
          className="flex flex-col items-center justify-center rounded"
          style={{
            width: 167,
            height: 44,
            background: "#1E40AF",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "#FFFFFF",
              letterSpacing: "0.0286em",
              lineHeight: "16px",
            }}
          >
            Pay everything
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "#FFFFFF",
              fontVariant: "small-caps",
              letterSpacing: "0.025em",
              lineHeight: "16px",
            }}
          >
            $000.00
          </span>
        </button>

        <button
          className="flex flex-col items-center justify-center rounded"
          style={{
            width: 160,
            height: 44,
            background: "#F4F7FB",
            border: "1px solid #CBD5E1",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: "#0F172A",
              letterSpacing: "0.0357em",
              lineHeight: "16px",
            }}
          >
            Pay flags only
          </span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "#0F172A",
              fontVariant: "small-caps",
              letterSpacing: "0.025em",
              lineHeight: "16px",
            }}
          >
            $000.00
          </span>
        </button>
      </footer>
    </div>
  );
}
