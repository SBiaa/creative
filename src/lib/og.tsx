import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Imagem de prévia (WhatsApp, Instagram, Facebook) no padrão 1200×630.
export const tamanhoOg = { width: 1200, height: 630 };

export async function imagemOg({ titulo, destaque, linha }: { titulo: string; destaque: string; linha: string }) {
  const caneca = await readFile(join(process.cwd(), "public/revenda/caneca-creative.png"));
  const src = `data:image/png;base64,${caneca.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#fef9ef",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700, color: "#00348f" }}>
            <span style={{ color: "#ff8d0b" }}>!</span>
            <span>Creative</span>
            <span style={{ fontSize: 26, fontWeight: 400, marginLeft: 10 }}>studio</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#00348f",
            }}
          >
            <span>{titulo}</span>
            <span style={{ color: "#d96f00" }}>{destaque}</span>
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 30, color: "#3a3a44", lineHeight: 1.35 }}>{linha}</div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "#ffffff",
            border: "10px solid #17c3b2",
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse só aceita <img> */}
          <img src={src} width={380} height={380} alt="" />
        </div>
      </div>
    ),
    tamanhoOg,
  );
}
