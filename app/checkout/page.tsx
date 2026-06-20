import Link from "next/link";

export default function CheckoutPage() {
  return (
    <div
      className="min-h-screen flex items-start justify-center pt-8 px-4"
      style={{ background: "#F0F4FF" }}
    >
      <div
        className="w-full max-w-[375px] bg-white rounded-xl overflow-hidden"
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.10)" }}
      >
        {/* Stripe-style header bar */}
        <div
          className="flex items-center gap-3 px-6 py-4"
          style={{ background: "#0055DE" }}
        >
          {/* Lock icon */}
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M14 7h-1V5A4 4 0 0 0 5 5v2H4a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1ZM7 5a2 2 0 1 1 4 0v2H7V5Zm2 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
              fill="white"
            />
          </svg>
          <span
            style={{ fontSize: 14, fontWeight: 500, color: "#FFFFFF" }}
          >
            Secure Checkout
          </span>
          <div className="ml-auto flex items-center gap-1.5">
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.65)" }}>
              powered by
            </span>
            {/* Stripe wordmark */}
            <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
              <path
                d="M5.44 5.42c0-.62.51-.86 1.36-.86 1.22 0 2.76.37 3.98 1.03V2.3C9.5 1.76 8.22 1.5 6.8 1.5 3.6 1.5 1.5 3.14 1.5 5.6c0 3.84 5.28 3.22 5.28 4.88 0 .73-.64 1-1.52 1-1.32 0-3-.55-4.33-1.28v3.36C2.3 14.22 3.72 14.5 5.26 14.5c3.28 0 5.52-1.62 5.52-4.1-.02-4.14-5.34-3.4-5.34-4.98Zm11.66-3.92-2.56.52v2.06l-1.36.28v2.48l1.36-.28v4.08c0 2.14 1.14 2.86 3.08 2.86.84 0 1.78-.14 2.44-.46V10.6a4.9 4.9 0 0 1-1.36.18c-.9 0-1.6-.3-1.6-1.34V6.56l2.96-.6V3.48l-2.96.6V1.5Zm7.84 2c-.86 0-1.54.37-1.9.63l-.12-.5h-2.66V14.3h3.06V7.2c.36-.48.98-.72 1.56-.72h.08V3.52c-.01 0-.01-.02-.02-.02Zm2.94 0H24.9v10.8h2.98V3.5Zm0-3.5H24.9v2.42h2.98V0Zm8.18 8.6V8c0-2.74-1.62-4.5-4.22-4.5S27.5 5.5 27.5 8.46c0 3.1 1.98 4.54 4.6 4.54 1.64 0 2.78-.5 3.64-1.32L34.3 9.82c-.64.56-1.34.82-2.12.82-1.04 0-1.72-.5-1.84-1.86h5.78c0-.06.02-.12.02-.18Zm-5.8-1.24c.16-1.14.76-1.76 1.72-1.76s1.56.6 1.56 1.76H30.26Z"
                fill="white"
              />
            </svg>
          </div>
        </div>

        {/* Order summary */}
        <div className="px-6 py-5" style={{ borderBottom: "1px solid #E2E8F0" }}>
          <div className="flex items-start justify-between">
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#0F172A" }}>
                LetsDriveSafer
              </p>
              <p
                className="mt-0.5"
                style={{ fontSize: 12, color: "#475569" }}
              >
                Bulk Payment – Los Angeles Citations
              </p>
            </div>
            <div className="text-right">
              <p style={{ fontSize: 28, fontWeight: 700, color: "#0F172A", lineHeight: "32px" }}>
                $200.00
              </p>
              <p style={{ fontSize: 11, color: "#94A3B8" }}>USD</p>
            </div>
          </div>

          {/* Line items */}
          <div
            className="mt-4 p-3 rounded-lg"
            style={{ background: "#F8FAFC" }}
          >
            {[
              { label: "Expired Registration – Red Light Camera", amount: "$100.00" },
              { label: "No Parking – Street Cleaning", amount: "$100.00" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-start py-1.5 first:pt-0 last:pb-0"
                style={{ borderBottom: "1px solid #E2E8F0" }}
              >
                <span
                  className="pr-4"
                  style={{ fontSize: 12, color: "#475569", lineHeight: "1.4" }}
                >
                  {item.label}
                </span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#0F172A", whiteSpace: "nowrap" }}>
                  {item.amount}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2">
              <span style={{ fontSize: 12, fontWeight: 600, color: "#0F172A" }}>
                Total
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>
                $200.00
              </span>
            </div>
          </div>
        </div>

        {/* Card form */}
        <div className="px-6 py-5 flex flex-col gap-4">
          {/* Card number */}
          <div>
            <label
              className="block mb-1.5"
              style={{ fontSize: 12, fontWeight: 500, color: "#334155" }}
            >
              Card number
            </label>
            <div
              className="flex items-center rounded-lg px-3"
              style={{
                height: 44,
                border: "1px solid #CBD5E1",
                background: "#FFFFFF",
              }}
            >
              <span
                className="flex-1"
                style={{ fontSize: 14, color: "#94A3B8" }}
              >
                1234 1234 1234 1234
              </span>
              <div className="flex gap-1.5 ml-2 shrink-0">
                {/* Visa */}
                <div
                  className="rounded flex items-center justify-center"
                  style={{ width: 34, height: 22, background: "#1A1F71" }}
                >
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#FFFFFF", letterSpacing: "0.02em" }}>
                    VISA
                  </span>
                </div>
                {/* Mastercard */}
                <div
                  className="rounded relative overflow-hidden flex items-center"
                  style={{ width: 34, height: 22 }}
                >
                  <div
                    className="absolute inset-0"
                    style={{ background: "#252525" }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{ width: 20, height: 20, background: "#EB001B", left: 0, top: 1 }}
                  />
                  <div
                    className="absolute rounded-full"
                    style={{ width: 20, height: 20, background: "#F79E1B", right: 0, top: 1 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Expiry + CVC */}
          <div className="flex gap-3">
            <div className="flex-1">
              <label
                className="block mb-1.5"
                style={{ fontSize: 12, fontWeight: 500, color: "#334155" }}
              >
                Expiry date
              </label>
              <div
                className="rounded-lg px-3 flex items-center"
                style={{
                  height: 44,
                  border: "1px solid #CBD5E1",
                  background: "#FFFFFF",
                  fontSize: 14,
                  color: "#94A3B8",
                }}
              >
                MM / YY
              </div>
            </div>
            <div className="flex-1">
              <label
                className="block mb-1.5"
                style={{ fontSize: 12, fontWeight: 500, color: "#334155" }}
              >
                CVC
              </label>
              <div
                className="rounded-lg px-3 flex items-center"
                style={{
                  height: 44,
                  border: "1px solid #CBD5E1",
                  background: "#FFFFFF",
                  fontSize: 14,
                  color: "#94A3B8",
                }}
              >
                •••
              </div>
            </div>
          </div>

          {/* Name */}
          <div>
            <label
              className="block mb-1.5"
              style={{ fontSize: 12, fontWeight: 500, color: "#334155" }}
            >
              Name on card
            </label>
            <div
              className="rounded-lg px-3 flex items-center"
              style={{
                height: 44,
                border: "1px solid #CBD5E1",
                background: "#FFFFFF",
                fontSize: 14,
                color: "#94A3B8",
              }}
            >
              Full name
            </div>
          </div>

          {/* Pay button */}
          <button
            className="w-full rounded-lg flex items-center justify-center gap-2 mt-1"
            style={{
              height: 44,
              background: "#0055DE",
              fontSize: 14,
              fontWeight: 600,
              color: "#FFFFFF",
            }}
            disabled
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M13 5H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1ZM3 9h10v3H3V9Zm0-3h10v2H3V6Z"
                fill="white"
              />
            </svg>
            Pay $200.00
          </button>

          {/* Demo notice */}
          <div className="flex items-center justify-center gap-2">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M7 0C3.14 0 0 3.14 0 7s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7Zm.7 10.5H6.3V6.3h1.4v4.2Zm0-5.6H6.3V3.5h1.4v1.4Z"
                fill="#94A3B8"
              />
            </svg>
            <span style={{ fontSize: 11, color: "#94A3B8" }}>
              Demo only – no payment will be processed
            </span>
          </div>
        </div>

        {/* Back link */}
        <div
          className="px-6 py-4"
          style={{ borderTop: "1px solid #E2E8F0" }}
        >
          <Link
            href="/"
            className="flex items-center gap-2"
            style={{ fontSize: 13, fontWeight: 500, color: "#475569" }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 12 6 8l4-4"
                stroke="#475569"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to citations
          </Link>
        </div>
      </div>
    </div>
  );
}
