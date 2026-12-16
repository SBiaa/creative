import { site } from "@/lib/site";
import { PhotoSlot, Polaroid, Sparkle } from "./ui";

export function Hero() {
  return (
    <section className="container hero">
      <div className="hero__text">
        <div className="eyebrow">estúdio de presentes criativos</div>
        <h1 className="h1">
          Caneca personalizada tem em toda esquina. <em>Exclusiva</em>, só aqui.
        </h1>
        <p className="hero__lead">
          Revenda presentes com arte única, catálogo novo todo mês e{" "}
          <strong>{site.commission} de comissão</strong>.
        </p>
        <div className="hero__actions">
          <a className="btn btn--orange" href="#cadastro">
            Quero ser revendedor(a)
          </a>
          <a className="btn btn--outline" href="#catalogos">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00348f"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
              <path d="M4 21V5" />
              <path d="M8 7h6M8 11h6" />
            </svg>
            Ver catálogos
          </a>
        </div>
      </div>

      <div className="collage">
        <Sparkle size={54} color="#ff8d0b" style={{ left: 0, top: "52%" }} />
        <Sparkle size={36} color="#17c3b2" style={{ right: "2%", bottom: "4%" }} />

        <Polaroid
          className="polaroid--a"
          caption="feita só pra ela"
          captionSize={24}
          tape={{ color: "rgba(23,195,178,0.55)", width: 90, height: 26, rotate: 3 }}
          style={{
            left: "4%",
            top: 0,
            width: 250,
            zIndex: 2,
            padding: "14px 14px 46px",
            transform: "rotate(-4deg)",
          }}
        >
          <PhotoSlot label="Foto: caneca" bg="#F1E7D3" color="#7A6A4E" aspect="1 / 1" />
        </Polaroid>

        <Polaroid
          className="polaroid--b"
          caption="presente de verdade"
          tape={{ color: "rgba(255,141,11,0.5)", width: 76, height: 22, rotate: -4 }}
          style={{
            right: 0,
            top: "30%",
            width: 220,
            zIndex: 3,
            padding: "12px 12px 40px",
            transform: "rotate(5deg)",
          }}
        >
          <PhotoSlot label="Foto: almofada" bg="#E3E9F5" color="#3D5590" aspect="1 / 1" />
        </Polaroid>

        <Polaroid
          className="polaroid--c"
          caption="kit de boas-vindas"
          style={{
            left: "26%",
            bottom: 0,
            width: 220,
            zIndex: 1,
            padding: "12px 12px 40px",
            transform: "rotate(3deg)",
          }}
        >
          <PhotoSlot label="Foto: kit empresa" bg="#DDF4F1" color="#1C6B63" aspect="4 / 3" />
        </Polaroid>

        <div className="collage__badge">!C exclusiva</div>
      </div>
    </section>
  );
}

export function Strip() {
  const items = [
    "canecas",
    "almofadas",
    "chaveiros",
    "chinelos",
    "squeezes",
    "kits para empresas",
  ];
  return (
    <div className="strip">
      <div className="strip__row">
        {items.map((item, i) => (
          <span key={item} style={{ display: "contents" }}>
            <span>{item}</span>
            {i < items.length - 1 && (
              <span aria-hidden="true" style={{ color: i % 2 === 0 ? "#ff8d0b" : "#17c3b2" }}>
                ✦
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
