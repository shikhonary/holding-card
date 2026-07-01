import { QRCodeSVG } from "qrcode.react";
import gobLogo from "@/assets/bd-govt-seal.png";
import unionLogo from "@/assets/union-logo.webp";
import type { Tables } from "@/integrations/supabase/types";
import frame from "@/assets/border.jpg";
import emergency from "@/assets/emergency.png"
import signature from "@/assets/signature.jpeg"

type HoldingCardType = Tables<"holding_cards">;

const BENGALI_FONT_FAMILY = "'SolaimanLipi', sans-serif";
const BENGALI_TEXT_STYLE = {
  fontFamily: BENGALI_FONT_FAMILY,
  lineHeight: 1.6,
} as const;

export const CardFront = ({ holding, forExport = false }: { holding: HoldingCardType; forExport?: boolean }) => (
  <div
    className={`bengali-text overflow-hidden relative flex flex-col ${forExport ? "" : "rounded-sm"}`}
    style={{
      width: "7.5in",
      height: "5.2in",
      background: "#FDFDFD",
      backgroundImage: `url(${frame})`,
      backgroundSize: "100% 100%",
      backgroundRepeat: "no-repeat",
      ...(forExport ? {} : { boxShadow: "0 1px 4px rgba(0,0,0,0.08)", border: "1px solid #ccc" }),
      ...BENGALI_TEXT_STYLE,
    }}
  >
    <div
      className="flex flex-col h-full w-full relative"
      style={{ zIndex: 1, ...BENGALI_TEXT_STYLE, padding: "10px 16px 6px 16px" }}
    >
      {/* ===== TOP HEADER SECTION ===== */}
      <div style={{ display: "flex", alignItems: "flex-start", position: "relative", minHeight: "70px" }}>
        {/* Pourasava Logo - Left */}
        <div style={{ flexShrink: 0, width: "100px", height: "100px", marginRight: "6px", marginLeft: "10px" }}>
          <img
            src={unionLogo}
            alt="নরসিংদী পৌরসভা"
            style={{ width: "100px", height: "100px", objectFit: "contain", borderRadius: "50%" }}
          />
        </div>

        {/* Title - Center */}
        <div style={{ flex: 1, textAlign: "center", paddingTop: "2px" }}>
          <h1
            style={{
              margin: 0,
              lineHeight: 1.1,
              fontSize: "65px",
              fontWeight: "bold",
              letterSpacing: "2px",
              marginTop: "-10px",
              color: "#E41E26",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            নরসিংদী পৌরসভা
          </h1>
          <p
            style={{
              margin: 0,
              lineHeight: 1,
              fontSize: "20px",
              color: "#E41E26",
              fontWeight: "bold",
              letterSpacing: "1px",
              marginTop: "-30px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            নরসিংদী ।
          </p>
        </div>

        {/* Government Seal - Right */}
        <div style={{ flexShrink: 0, width: "100px", height: "100px", marginRight: "13px", }}>
          <img
            src={gobLogo}
            alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার"
            style={{ width: "100px", height: "100px", objectFit: "contain" }}
          />
        </div>
      </div>

      <div className="w-full flex">
        <div className="w-4/6">
          {/* ===== EMERGENCY SERVICES BAR ===== */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: "#1B6B3A",
              borderRadius: "4px",
              padding: "3px 10px",
              borderBottom: "3px solid #912E5D",
              marginTop: "4px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                whiteSpace: "nowrap",
                marginRight: "14px",
                backgroundColor: "#234697",
                color: "white",
                padding: "5px",
                borderRadius: "10px",
                ...BENGALI_TEXT_STYLE,
              }}
            >
              জরুরী সেবাঃ
            </span>
            <div style={{ display: "flex", flex: 1, justifyContent: "space-between" }}>
              {[
                { label: "পৌরসভা", value: "০২৯৪-৬৩১৫৪" },
                { label: "ফায়ার সার্ভিস", value: "০১৭৩০-০০২১৫৬" },
                { label: "থানা", value: "০১৩২০-০৯১৩৮০" },
                { label: "জরুরী বিদ্যুৎ", value: "০১৭৬৯-৪০১৬০০" },
              ].map((item) => (
                <div key={item.label} style={{ textAlign: "center", ...BENGALI_TEXT_STYLE }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "black", lineHeight: 1.2, ...BENGALI_TEXT_STYLE }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: "12px", color: "black", fontWeight: 600, lineHeight: 1.2, letterSpacing: "0.3px", ...BENGALI_TEXT_STYLE }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== MAIN CONTENT AREA ===== */}
          <div className="relative flex-1" style={{ marginTop: "-2px", marginLeft: "10px", ...BENGALI_TEXT_STYLE }}>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                zIndex: 0,
                opacity: 0.2,
                backgroundImage: `url(${unionLogo})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center center",
                backgroundSize: "auto 112%",
                marginLeft: "180px",
                marginTop: "20px"
              }}
            />
            <div className="space-y-2.5 pr-[74px] pb-[6px] relative" style={{ zIndex: 1 }}>
              {/* মালিকের নাম */}
              <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, color: "#000000", marginTop: "0" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "25px",
                    fontWeight: 600,
                    width: "150px",
                    color: "#343377",
                    whiteSpace: "nowrap",
                    marginRight: "6px",
                    letterSpacing: "-0.5px",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  <span>মালিকের নাম</span>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>ঃ</span>
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 700,
                    color: "#000000",
                    flex: 1,
                    whiteSpace: "nowrap",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  {holding.name}
                </span>
              </div>

              {/* পিতা/স্বামীর নাম */}
              <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, color: "#000000", marginTop: "-18px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "25px",
                    fontWeight: 600,
                    width: "150px",
                    color: "#343377",
                    whiteSpace: "nowrap",
                    letterSpacing: "-1.8px",
                    marginRight: "6px",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  <span>পিতা/স্বামীর নাম</span>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>ঃ</span>
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 700,
                    color: "#000000",
                    flex: 1,
                    whiteSpace: "nowrap",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  {holding.guardian_name}
                </span>
              </div>

              {/* হোল্ডিং নং */}
              <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, color: "#000000", marginTop: "-18px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "25px",
                    fontWeight: 600,
                    width: "150px",
                    color: "#343377",
                    whiteSpace: "nowrap",
                    marginRight: "6px",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  <span>হোল্ডিং নং</span>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>ঃ</span>
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 700,
                    color: "#000000",
                    flex: 1,
                    whiteSpace: "nowrap",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  {holding.holding_no}
                </span>
              </div>

              {/* ওয়ার্ড নং */}
              <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, color: "#000000", marginTop: "-18px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "25px",
                    fontWeight: 600,
                    width: "150px",
                    color: "#343377",
                    whiteSpace: "nowrap",
                    marginRight: "6px",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  <span>ওয়ার্ড নং</span>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>ঃ</span>
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 700,
                    color: "#000000",
                    flex: 1,
                    whiteSpace: "nowrap",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  {holding.ward_no}
                </span>
              </div>

              {/* গ্রাম/মহল্লা */}
              <div className="flex items-center" style={{ ...BENGALI_TEXT_STYLE, color: "#000000", marginTop: "-18px" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "25px",
                    fontWeight: 600,
                    width: "150px",
                    color: "#343377",
                    whiteSpace: "nowrap",
                    marginRight: "6px",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  <span>গ্রাম/মহল্লা</span>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>ঃ</span>
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 700,
                    color: "#000000",
                    flex: 1,
                    whiteSpace: "nowrap",
                    ...BENGALI_TEXT_STYLE,
                  }}
                >
                  {holding.village}
                </span>
              </div>
            </div>
          </div>

          {/* ===== BOTTOM SECTION ===== */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginTop: "auto",
              marginLeft: "10px"
            }}
          >
            <div className="flex gap-x-5">
              <img src={emergency} alt="Emergency" style={{ width: "50px", height: "60px" }} />
              <div style={{ marginTop: "1px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", ...BENGALI_TEXT_STYLE }}>
                <p style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  lineHeight: 1,
                  marginTop: "1px",
                  fontFamily: "'SolaimanLipi', Arial, sans-serif",
                  letterSpacing: "-0.5px"
                }}>
                  জরুরি সেবা
                </p>
                <p
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "#D4202C",
                    lineHeight: 1,
                    marginTop: "-10px",
                    fontFamily: "'SolaimanLipi', Arial, sans-serif",
                    letterSpacing: "3px"
                  }}
                >
                  ৯৯৯
                </p>
              </div>

            </div>
            {/* Center: Footer Message */}

            {/* Right: Signature & Administrator */}

          </div>
          <div
            style={{
              flex: 1,
              fontSize: "14px",
              fontWeight: 700,
              color: "#8B3058",
              ...BENGALI_TEXT_STYLE,
              lineHeight: 1.3,
              paddingBottom: "2px",
              marginLeft: "10px",
              marginTop: "10px"
            }}
          >
            নিয়মিত পৌর কর পরিশোধ করুন, শহর পরিষ্কার-পরিচ্ছন্ন রাখুন ও সেবা নিন।
          </div>
        </div>

        <div className="w-2/6 flex flex-col items-center justify-between">
          <div className="mt-10" style={{ zIndex: 2 }}>
            <QRCodeSVG
              value={[
                "নরসিংদী পৌরসভা",
                `মালিকঃ ${holding.name}`,
                `পিতাঃ ${holding.guardian_name}`,
                `হোল্ডিং- ${holding.holding_no}`,
                `ওয়াড- ${holding.ward_no}`,
                `এলাকাঃ ${holding.village}`,
              ].join("\n")}
              size={150}
              level="L"
              fgColor="#000000"
              bgColor="#ffffff"
            />
          </div>
          <div
            style={{
              flexShrink: 0,
              textAlign: "center",
              width: "150px",
              marginBottom: "6px",
              ...BENGALI_TEXT_STYLE,
            }}
          >
            <img
              src={signature}
              alt="স্বাক্ষর"
              style={{
                display: "block",
                margin: "0 auto 2px",
                height: "35px",
                width: "auto",
                objectFit: "contain",
                mixBlendMode: "multiply",
              }}
            />
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#000", lineHeight: 1.3, ...BENGALI_TEXT_STYLE }}>
              মোছাঃ নাদিরা আখতার
            </div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#000", lineHeight: 1.2, ...BENGALI_TEXT_STYLE }}>
              প্রশাসক
            </div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#000", lineHeight: 1.2, ...BENGALI_TEXT_STYLE }}>
              নরসিংদী পৌরসভা
            </div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: "#000", lineHeight: 1.2, ...BENGALI_TEXT_STYLE }}>
              নরসিংদী ।
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
);

export default CardFront;
