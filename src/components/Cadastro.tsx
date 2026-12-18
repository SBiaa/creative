"use client";

import { useState, type FormEvent } from "react";
import { salvarCadastro } from "@/app/revenda/actions";
import { camposDoCadastro, mensagemWhatsCadastro, validarCadastro } from "@/lib/cadastro";
import { site, whatsappLink } from "@/lib/site";
import { PhotoSlot, Polaroid } from "./ui";

type Estado = "livre" | "enviando" | "enviado" | "erro";

export function Cadastro() {
  const [estado, setEstado] = useState<Estado>("livre");
  const [erro, setErro] = useState("");

  // Confere os dados, abre o WhatsApp da !Creative já com eles e salva o
  // cadastro no painel. Mesmo fluxo do formulário da /revenda.
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const data = new FormData(e.currentTarget);
    const campos = camposDoCadastro(data);
    const invalido = validarCadastro(campos);
    if (invalido) {
      setErro(invalido);
      setEstado("erro");
      return;
    }
    // Abre a aba antes de qualquer await, senão o navegador bloqueia.
    window.open(whatsappLink(mensagemWhatsCadastro(campos)), "_blank", "noopener,noreferrer");
    data.set("origem", "home");
    setEstado("enviando");
    try {
      const r = await salvarCadastro(data);
      if (r.ok) {
        setEstado("enviado");
      } else {
        setErro(r.erro);
        setEstado("erro");
      }
    } catch {
      // Sem conexão com o banco: o WhatsApp já abriu, então o contato não se perde.
      setEstado("enviado");
    }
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
          <label className="field">
            <span>
              E-mail <span className="field__opc">(opcional, pra acessar o painel de revendedor)</span>
            </span>
            <input type="email" name="email" autoComplete="email" maxLength={200} placeholder="voce@email.com" />
          </label>
          <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
          <button
            type="submit"
            className="btn btn--orange"
            style={{ justifyContent: "center" }}
            disabled={estado === "enviando"}
          >
            {estado === "enviando" ? "Enviando…" : "Quero receber o catálogo do mês"}
          </button>
          <p className="form__nota">Ao enviar, abrimos o WhatsApp com a sua mensagem pronta.</p>
          {estado === "enviado" && (
            <p role="status" className="form__status">
              Cadastro recebido! Agora é só apertar enviar no WhatsApp. A gente te responde por lá e, quando
              aprovar, manda o link pra você entrar no painel.
            </p>
          )}
          {estado === "erro" && (
            <p role="alert" className="form__status form__status--erro">
              {erro}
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
