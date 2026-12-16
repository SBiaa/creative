import type { CSSProperties, ReactNode } from "react";

export function Sparkle({
  size,
  color,
  style,
  className,
}: {
  size: number;
  color: string;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className ?? "sparkle"}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
    >
      <path d="M12 1l2.2 7.8L22 11l-7.8 2.2L12 21l-2.2-7.8L2 11l7.8-2.2z" />
    </svg>
  );
}

/** Espaço reservado para uma foto real (trocar por next/image quando tivermos as fotos). */
export function PhotoSlot({
  label,
  bg,
  color,
  aspect,
  className = "",
  style,
}: {
  label: string;
  bg: string;
  color: string;
  aspect?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`slot ${className}`}
      style={{ background: bg, color, aspectRatio: aspect, ...style }}
    >
      {label}
    </div>
  );
}

export function Polaroid({
  children,
  caption,
  captionSize = 22,
  tape,
  className = "",
  style,
}: {
  children: ReactNode;
  caption: string;
  captionSize?: number;
  tape?: { color: string; width: number; height: number; rotate: number };
  className?: string;
  style: CSSProperties;
}) {
  return (
    <div className={`polaroid ${className}`} style={style}>
      {tape && (
        <div
          className="tape"
          style={{
            top: -tape.height / 2 - 1,
            width: tape.width,
            height: tape.height,
            marginLeft: -tape.width / 2,
            background: tape.color,
            transform: `rotate(${tape.rotate}deg)`,
          }}
        />
      )}
      {children}
      <div
        className="polaroid__caption"
        style={{ bottom: 8, fontSize: captionSize }}
      >
        {caption}
      </div>
    </div>
  );
}
