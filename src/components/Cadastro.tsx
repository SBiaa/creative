"use client";

import { useState, type FormEvent } from "react";
import { salvarCadastro } from "@/app/revenda/actions";
import { site, whatsappLink } from "@/lib/site";
import { PhotoSlot, Polaroid } from "./ui";

export function Cadastro() {
  const [sent, setSent] = useState(false);

  // Salva o cadastro no painel e abre o WhatsApp da !Creative já com os dados.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nome = String(data.get("nome") ?? "").trim();
    const whatsapp = String(data.get("whatsapp") ?? "").trim();
    const cidade = String(data.get("cidade") ?? "").trim();
    const text =
      `Oi! Quero ser revendedor(a) da !Creative e receber o catálogo do mês.\n\n` +
      `Nome: ${nome}\nWhatsApp: ${whatsapp}\nCidade: ${cidade}`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    data.set("origem", "home");
    // Se o banco falhar, o WhatsApp já abriu: o contato não se perde.
    salvarCadastro(data).catch(() => {});
    setSent(true);
  }

  return (
    <section id="cadastro" className="section-signup">
      <div className="container">
        <div className="signup__text">
          <h2 className="h2">
            Bora <em>revender</em> com a gente?
          </h2>
          <p className="lead">A gente te manda o catálogo do mês pelo WhatsApp.</p>
          <div style={{ position: "relative", alignSelf: "flex-start", width: 260, height: 230, marginTop: 12 }}>
            <Polaroid
              caption="chega assim"
              tape={{ color: "rgba(23,195,178,0.55)", width: 80, height: 22, rotate: 3 }}
              style={{
                position: "relative",
                width: 260,
                padding: "12px 12px 40px",
                transform: "rotate(-3deg)",
              }}
            >
              <PhotoSlot label="Foto: unboxing" bg="#F1E7D3" color="#7A6A4E" aspect="4 / 3" />
            </Polaroid>
          </div>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <label className="field">
            Seu nome
            <input
              type="text"
              name="nome"
              autoComplete="name"
              required
              placeholder="Como você quer ser chamado(a)"
            />
          </label>
          <label className="field">
            WhatsApp
            <input
              type="tel"
              name="whatsapp"
              autoComplete="tel"
              required
              placeholder="(11) 90000-0000"
            />
          </label>
          <label className="field">
            Cidade
            <input
              type="text"
              name="cidade"
              autoComplete="address-level2"
              required
              placeholder="Onde você vai revender"
            />
          </label>
          <button type="submit" className="btn btn--orange" style={{ justifyContent: "center" }}>
            Quero receber o catálogo
          </button>
          {sent && (
            <p role="status" className="lead" style={{ fontSize: 15, textAlign: "center" }}>
              Abrimos o WhatsApp pra você enviar o cadastro. Se não abriu, é só
              chamar direto abaixo.
            </p>
          )}
          <a className="form__whats" href={whatsappLink()}>
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00348f"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
            </svg>
            ou chama direto: {site.phoneLabel}
          </a>
        </form>
      </div>
    </section>
  );
}
