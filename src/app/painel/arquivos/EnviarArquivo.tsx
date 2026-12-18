"use client";

import { upload } from "@vercel/blob/client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { registrarArquivo } from "./actions";

// Nome seguro para o caminho no Blob (sem acentos nem espaços).
function nomeSeguro(nome: string) {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .slice(-120);
}

export function EnviarArquivo() {
  const router = useRouter();
  const [progresso, setProgresso] = useState<number | null>(null);
  const [erro, setErro] = useState("");
  const [ok, setOk] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("arquivo");
    if (!(file instanceof File) || !file.size) {
      setErro("Escolha um arquivo.");
      return;
    }
    setErro("");
    setOk(false);
    setProgresso(0);
    try {
      const pathname = `arquivos/${crypto.randomUUID()}/${nomeSeguro(file.name)}`;
      await upload(pathname, file, {
        access: "private",
        handleUploadUrl: "/api/arquivos/upload",
        contentType: file.type || undefined,
        multipart: file.size > 8 * 1024 * 1024,
        onUploadProgress: ({ percentage }) => setProgresso(Math.round(percentage)),
      });
      const r = await registrarArquivo({
        pathname,
        titulo: String(data.get("titulo") ?? ""),
        descricao: String(data.get("descricao") ?? ""),
        categoria: String(data.get("categoria") ?? "outros"),
        nomeArquivo: file.name,
      });
      if (r.erro) throw new Error(r.erro);
      form.reset();
      setOk(true);
      router.refresh();
    } catch (err) {
      const msg = (err as Error).message ?? "";
      setErro(
        /content type/i.test(msg)
          ? "Tipo de arquivo não aceito. Use PDF, imagem, vídeo ou ZIP."
          : /too large|size/i.test(msg)
            ? "Arquivo grande demais (máximo 200 MB)."
            : msg || "Não deu para enviar. Tente de novo.",
      );
    } finally {
      setProgresso(null);
    }
  }

  const enviando = progresso !== null;
  return (
    <form onSubmit={onSubmit} className="pn-card" style={{ display: "grid", gap: 14 }}>
      <h2>Enviar arquivo</h2>
      <div className="pn-grid">
        <label className="pn-campo">
          Título
          <input name="titulo" required maxLength={120} placeholder="Catálogo de dezembro" />
        </label>
        <label className="pn-campo">
          Seção
          <select name="categoria" defaultValue="catalogo">
            <option value="catalogo">Catálogo do mês</option>
            <option value="divulgacao">Kit de divulgação</option>
            <option value="outros">Outros</option>
          </select>
        </label>
      </div>
      <label className="pn-campo">
        Descrição (opcional)
        <input name="descricao" maxLength={500} placeholder="Ex.: artes para status do WhatsApp" />
      </label>
      <label className="pn-campo">
        Arquivo (PDF, imagem, vídeo ou ZIP, até 200 MB)
        <input type="file" name="arquivo" required accept="application/pdf,image/*,video/*,.zip" />
      </label>
      {erro && (
        <p role="alert" className="pn-aviso">
          {erro}
        </p>
      )}
      {ok && (
        <p role="status" className="pn-aviso pn-aviso--ok">
          Arquivo enviado! Já aparece para os revendedores.
        </p>
      )}
      <button type="submit" className="pn-btn pn-btn--laranja" disabled={enviando} style={{ justifySelf: "start" }}>
        {enviando ? `Enviando… ${progresso}%` : "Enviar arquivo"}
      </button>
    </form>
  );
}
