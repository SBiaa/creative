import type { ReactNode } from "react";
import { site } from "@/lib/site";

const steps: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Faça seu cadastro",
    text: "Rapidinho, pelo formulário ou WhatsApp.",
    icon: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21a7 7 0 0 1 14 0" />
        <path d="M19 8v6M16 11h6" />
      </>
    ),
  },
  {
    title: "Receba o catálogo",
    text: "Todo mês, com coleções novas.",
    icon: (
      <>
        <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
        <path d="M4 21V5" />
        <path d="M8 7h6M8 11h6" />
      </>
    ),
  },
  {
    title: "Mostre e venda",
    text: "Pra amigos, clientes e empresas.",
    icon: (
      <>
        <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
  },
  {
    title: "Ganhe sua parte",
    text: `${site.commission} de cada pedido é seu.`,
    icon: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 12h.01M18 12h.01" />
      </>
    ),
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="section-how">
      <div className="container">
        <h2 className="h2">
          Como funciona a <em>revenda</em>
        </h2>
        <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <div className="step__icon">
                <svg
                  aria-hidden="true"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00348f"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon}
                </svg>
                <div className="step__num" aria-hidden="true">
                  {i + 1}
                </div>
              </div>
              <h3>
                <span className="sr-only">Passo {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
