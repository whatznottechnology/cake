import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #FF4769 0%, #FFC837 100%)",
        }}
      >
        {/* Cake slice silhouette using simple shapes */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "1px",
          }}
        >
          {/* Top arc (cherry on top) */}
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "white",
              opacity: 0.95,
            }}
          />
          {/* Cake body */}
          <div
            style={{
              width: "16px",
              height: "10px",
              background: "white",
              borderRadius: "2px 2px 3px 3px",
              opacity: 0.95,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
