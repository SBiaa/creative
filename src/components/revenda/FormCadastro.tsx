"use client";

import { useState, type FormEvent } from "react";
import { salvarCadastro } from "@/app/revenda/actions";
import { camposDoCadastro, mensagemWhatsCadastro, validarCadastro } from "@/lib/cadastro";
import { site, whatsappLink } from "@/lib/site";

type Estado = "livre" | "enviando" | "enviado" | "erro";

// Salva o cadastro no painel da !Creative e abre o WhatsApp já com os dados,
// para a conversa começar na hora.
export function FormCadastro() {
  const [estado, setEstado] = useState<Estado>("livre");
  const [erro, setErro] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const data = new FormData(e.currentTarget);
    const campos = camposDoCadastro(data);
    // Confere antes de abrir o WhatsApp: depois que o app abre, a pessoa não vê
    // mais o aviso de erro na página.
    const invalido = validarCadastro(campos);
    if (invalido) {
      setErro(invalido);
      setEstado("erro");
      return;
    }

    // Abre a aba antes de esperar o servidor: depois de um await o navegador
    // bloqueia a janela nova.
    window.open(whatsappLink(mensagemWhatsCadastro(campos)), "_blank", "noopener,noreferrer");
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
    <form className="rv-form" onSubmit={onSubmit} data-reveal>
      <label className="rv-field">
        Nome
        <input type="text" name="nome" autoComplete="name" required maxLength={120} placeholder="Como você se chama?" />
      </label>
      <label className="rv-field">
        WhatsApp
        <input type="tel" name="whatsapp" autoComplete="tel" required maxLength={30} placeholder="(11) 90000-0000" />
      </label>
      <label className="rv-field">
        Cidade
        <input type="text" name="cidade" autoComplete="address-level2" required maxLength={120} placeholder="Onde você mora?" />
      </label>
      <label className="rv-field">
        E-mail <span className="rv-field__opc">(opcional, pra acessar o painel de revendedor)</span>
        <input type="email" name="email" autoComplete="email" maxLength={200} placeholder="voce@email.com" />
      </label>
      <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="rv-hp" />
      <button type="submit" className="rv-btn" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando…" : "Quero receber o catálogo do mês"}
      </button>
      <p className="rv-form__nota">Ao enviar, abrimos o WhatsApp com a sua mensagem pronta.</p>
      {estado === "enviado" && (
        <p role="status" className="rv-form__status">
          Cadastro recebido! Agora é só apertar enviar no WhatsApp. A gente te responde por lá e, quando aprovar,
          manda o link pra você entrar no painel.
        </p>
      )}
      {estado === "erro" && (
        <p role="alert" className="rv-form__status">
          {erro}
        </p>
      )}
      <a className="rv-form__whats" href={whatsappLink()}>
        ou chama direto: {site.phoneLabel}
      </a>
    </form>
  );
}
