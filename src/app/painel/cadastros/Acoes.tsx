"use client";

import { useActionState, useState, useTransition } from "react";
import { linkWhatsPara } from "@/lib/whats";
import { aprovarCadastro, mudarStatus, novoLinkDeAcesso, type ResultadoAcesso } from "./actions";

type Props = {
  id: string;
  nome: string;
  whatsapp: string;
  email: string | null;
  status: string;
  temAcesso: boolean;
};

export function Acoes({ id, nome, whatsapp, email, status: statusInicial, temAcesso: tinhaAcesso }: Props) {
  const [abrirAprovar, setAbrirAprovar] = useState(false);
  const [pendente, startTransition] = useTransition();
  const [aprovado, aprovar, aprovando] = useActionState<ResultadoAcesso, FormData>(aprovarCadastro, {});
  const [novo, gerarNovo, gerando] = useActionState<ResultadoAcesso, FormData>(novoLinkDeAcesso, {});
  const resultado = aprovado.link || aprovado.erro ? aprovado : novo;
  // Logo depois de aprovar, a lista ainda não recarregou.
  const status = aprovado.link ? "aprovado" : statusInicial;
  const temAcesso = tinhaAcesso || Boolean(aprovado.link);
  const primeiroNome = nome.split(" ")[0];

  const status_ = (s: string) => startTransition(() => mudarStatus(id, s));

  return (
    <>
      <div className="pn-item__acoes">
        <a
          className="pn-btn pn-btn--whats"
          href={linkWhatsPara(whatsapp, `Oi, ${primeiroNome}! Aqui é da !Creative, recebemos seu cadastro de revendedor(a).`)}
          target="_blank"
          rel="noreferrer"
        >
          Chamar no WhatsApp
        </a>
        {status === "novo" && (
          <button type="button" className="pn-btn pn-btn--linha" disabled={pendente} onClick={() => status_("contatado")}>
            Marcar como em conversa
          </button>
        )}
        {status !== "aprovado" && (
          <button type="button" className="pn-btn pn-btn--laranja" onClick={() => setAbrirAprovar((v) => !v)}>
            Aprovar e criar acesso
          </button>
        )}
        {status !== "aprovado" && status !== "recusado" && (
          <button
            type="button"
            className="pn-btn pn-btn--linha"
            disabled={pendente}
            onClick={() => {
              if (window.confirm(`Recusar o cadastro de ${primeiroNome}? Dá pra reabrir depois.`)) status_("recusado");
            }}
          >
            Recusar
          </button>
        )}
        {status === "recusado" && (
          <button type="button" className="pn-btn pn-btn--linha" disabled={pendente} onClick={() => status_("novo")}>
            Reabrir
          </button>
        )}
        {temAcesso && !aprovado.link && (
          <form action={gerarNovo}>
            <input type="hidden" name="id" value={id} />
            <button type="submit" className="pn-btn pn-btn--linha" disabled={gerando}>
              {gerando ? "Gerando…" : "Novo link de senha"}
            </button>
          </form>
        )}
      </div>

      {abrirAprovar && status !== "aprovado" && !aprovado.link && (
        <form action={aprovar} className="pn-item__extra pn-aprovar">
          <input type="hidden" name="id" value={id} />
          <label className="pn-campo">
            E-mail para o acesso
            <input type="email" name="email" defaultValue={email ?? ""} required autoComplete="off" />
          </label>
          <button type="submit" className="pn-btn pn-btn--laranja" disabled={aprovando}>
            {aprovando ? "Criando…" : "Criar acesso"}
          </button>
        </form>
      )}

      {resultado.erro && (
        <p role="alert" className="pn-item__extra pn-aviso">
          {resultado.erro}
        </p>
      )}
      {resultado.link && (
        <LinkDeSenha link={resultado.link} whatsapp={whatsapp} nome={primeiroNome} enviadoPara={resultado.enviadoPara} />
      )}
    </>
  );
}

function LinkDeSenha({ link, whatsapp, nome, enviadoPara }: { link: string; whatsapp: string; nome: string; enviadoPara?: string }) {
  const [copiado, setCopiado] = useState(false);
  const mensagem =
    `Oi, ${nome}! Seu acesso ao painel de revendedor(a) da !Creative está pronto. ` +
    `Crie sua senha por este link (vale 7 dias):\n${link}`;
  return (
    <div className="pn-item__extra pn-link" role="status">
      {enviadoPara ? (
        <strong>
          Acesso pronto! Mandamos o convite por e-mail para {enviadoPara}. Se quiser, mande também pelo WhatsApp (o link
          vale 7 dias):
        </strong>
      ) : (
        <strong>Acesso pronto. Mande este link para a pessoa criar a senha (vale 7 dias):</strong>
      )}
      <code>{link}</code>
      <div className="pn-link__acoes">
        <a className="pn-btn pn-btn--whats" href={linkWhatsPara(whatsapp, mensagem)} target="_blank" rel="noreferrer">
          Enviar pelo WhatsApp
        </a>
        <button
          type="button"
          className="pn-btn pn-btn--linha"
          onClick={async () => {
            await navigator.clipboard.writeText(link);
            setCopiado(true);
          }}
        >
          {copiado ? "Copiado!" : "Copiar link"}
        </button>
      </div>
    </div>
  );
}
