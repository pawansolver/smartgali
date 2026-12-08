import { ImageResponse } from "next/og";

export const alt =
  "SmartGali by NighwanTech — Har Gali Smart, Har Pados Connected.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #FFF7ED 0%, #FAF8F3 52%, #ECFDF5 100%)",
          padding: "56px 64px",
          color: "#0F172A",
          fontFamily: "sans-serif",
          border: "12px solid #FFFFFF",
        }}
      >
        {/* Top Row: SmartGali Emblem + Parent Company Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "18px",
                backgroundColor: "#FFFFFF",
                border: "2px solid #FED7AA",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px",
                gap: "6px",
              }}
            >
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "6px",
                  backgroundColor: "#EA7C24",
                }}
              />
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "6px",
                  backgroundColor: "#16A34A",
                }}
              />
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "6px",
                  backgroundColor: "#16A34A",
                }}
              />
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "6px",
                  backgroundColor: "#EA7C24",
                }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "38px",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "#0F172A",
                }}
              >
                SmartGali
              </span>
              <span style={{ fontSize: "17px", fontWeight: 600, color: "#475569" }}>
                Neighbourhood Commerce · Services · Society Ecosystem
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            smartgali.com · By NighwanTech
          </div>
        </div>

        {/* Center Greeting & Tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#FFEDD5",
              border: "1px solid #FDBA74",
              fontSize: "19px",
              color: "#C2410C",
              fontWeight: 700,
            }}
          >
            Namaste · Har Gali Smart, Har Pados Connected.
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#0F172A",
            }}
          >
            Apne Mohalle aur Society Ki Har Zaroorat — Ek Hi App Par.
          </div>
        </div>

        {/* Bottom Pillar Chips + Direct Contact */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px", fontSize: "17px", fontWeight: 700 }}>
            {[
              { label: "Local Shops", bg: "#DCFCE7", fg: "#166534" },
              { label: "Home Services", bg: "#FFEDD5", fg: "#9A3412" },
              { label: "Society & RWA", bg: "#E0E7FF", fg: "#1E3A8A" },
              { label: "Mohalla Community", bg: "#F1F5F9", fg: "#0F172A" },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  padding: "10px 18px",
                  borderRadius: "999px",
                  backgroundColor: pill.bg,
                  color: pill.fg,
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "17px",
              fontWeight: 700,
              color: "#475569",
            }}
          >
            connect@smartgali.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
