import type { ReactNode } from "react";
import { PhotoSlot } from "./ui";

type Product = {
  name: string;
  photo: string;
  bg: string;
  color: string;
  icon: ReactNode;
};

const products: Product[] = [
  {
    name: "Canecas",
    photo: "Foto: caneca",
    bg: "#F1E7D3",
    color: "#7A6A4E",
    icon: (
      <>
        <path d="M4 6h12v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" />
        <path d="M16 9h2a3 3 0 0 1 0 6h-2" />
      </>
    ),
  },
  {
    name: "Almofadas",
    photo: "Foto: almofada",
    bg: "#E3E9F5",
    color: "#3D5590",
    icon: <path d="M4 5c3 1.5 13 1.5 16 0-1.5 4.5-1.5 9.5 0 14-3-1.5-13-1.5-16 0 1.5-4.5 1.5-9.5 0-14z" />,
  },
  {
    name: "Chaveiros",
    photo: "Foto: chaveiro",
    bg: "#DDF4F1",
    color: "#1C6B63",
    icon: (
      <>
        <circle cx="7" cy="7" r="3" />
        <path d="M9.2 9.2l2.3 2.3" />
        <rect x="11" y="11" width="9" height="9" rx="2.5" />
      </>
    ),
  },
  {
    name: "Chinelos",
    photo: "Foto: chinelo",
    bg: "#F1E7D3",
    color: "#7A6A4E",
    icon: (
      <>
        <path d="M12 3c3.5 0 5 3 5 7s-1 11-5 11-5-7-5-11 1.5-7 5-7z" />
        <path d="M12 7l-3.5 5M12 7l3.5 5" />
      </>
    ),
  },
  {
    name: "Squeezes",
    photo: "Foto: squeeze",
    bg: "#E3E9F5",
    color: "#3D5590",
    icon: (
      <>
        <rect x="9" y="2" width="6" height="3" rx="1" />
        <path d="M8 7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z" />
        <path d="M8 11h8" />
      </>
    ),
  },
];

export function Produtos() {
  return (
    <section id="produtos" className="container section-produtos">
      <div className="section-head__text" style={{ maxWidth: 620 }}>
        <h2 className="h2">
          Saiu do <em>estúdio</em>
        </h2>
        <p className="lead">
          O que você vai vender, do jeito que chega na mão do cliente.
        </p>
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product" key={p.name}>
            <PhotoSlot label={p.photo} bg={p.bg} color={p.color} />
            <div className="product__name">
              <svg
                aria-hidden="true"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ff8d0b"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {p.icon}
              </svg>
              {p.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
