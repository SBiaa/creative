"use client";

import Image from "@tiptap/extension-image";
import { EditorContent, useEditor, useEditorState, type Editor as TipTap } from "@tiptap/react";
import { Placeholder } from "@tiptap/extensions";
import StarterKit from "@tiptap/starter-kit";
import { useRouter } from "next/navigation";
import "@/components/blog/post.css";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { slugDe } from "@/lib/blog-slug";
import { enviarImagemBlog } from "@/lib/enviar-imagem";
import { apagarPost, salvarPost, type DadosPost } from "./actions";

type Inicial = Omit<DadosPost, "status"> & { id?: string; status: "rascunho" | "publicado" };

export function EditorPost({ inicial }: { inicial: Inicial }) {
  const router = useRouter();
  const [titulo, setTitulo] = useState(inicial.titulo);
  const [slug, setSlug] = useState(inicial.slug);
  const [slugManual, setSlugManual] = useState(!!inicial.id);
  const [capa, setCapa] = useState(inicial.capa);
  const [status, setStatus] = useState(inicial.status);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [pendente, start] = useTransition();
  const mudou = useRef(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image,
      Placeholder.configure({ placeholder: "Escreva aqui…" }),
    ],
    content: inicial.conteudo,
    immediatelyRender: false,
    editorProps: { attributes: { class: "post-corpo pn-editor__area", "aria-label": "Texto do post" } },
    onUpdate: () => {
      mudou.current = true;
    },
  });

  async function enviar(file: File | undefined, onde: "capa" | "texto") {
    if (!file) return;
    setErro("");
    setEnviando(true);
    try {
      const url = await enviarImagemBlog(file);
      if (onde === "capa") setCapa(url);
      else editor?.chain().focus().setImage({ src: url, alt: "" }).run();
    } catch (e) {
      setErro((e as Error).message || "Não deu para enviar a imagem.");
    } finally {
      setEnviando(false);
    }
  }

  function salvar(e: FormEvent<HTMLFormElement>, novoStatus: Inicial["status"]) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setErro("");
    setAviso("");
    start(async () => {
      const r = await salvarPost({
        id: inicial.id,
        titulo,
        slug,
        resumo: String(form.get("resumo") ?? ""),
        capa,
        conteudo: editor?.getHTML() ?? "",
        publico: String(form.get("publico") ?? "publico"),
        status: novoStatus,
      });
      if (r.erro) {
        setErro(r.erro);
        return;
      }
      mudou.current = false;
      setStatus(novoStatus);
      if (r.slug) setSlug(r.slug);
      setAviso(novoStatus === "publicado" ? "Post publicado!" : "Rascunho salvo.");
      if (!inicial.id && r.id) router.replace(`/painel/blog/${r.id}/editar`);
      else router.refresh();
    });
  }

  const publicado = status === "publicado";
  return (
    <form
      className="pn-editor"
      onSubmit={(e) => {
        const botao = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        salvar(e, (botao?.value as Inicial["status"]) ?? "rascunho");
      }}
    >
      <div className="pn-card" style={{ display: "grid", gap: 14 }}>
        <label className="pn-campo">
          Título
          <input
            name="titulo"
            required
            maxLength={160}
            value={titulo}
            onChange={(e) => {
              setTitulo(e.target.value);
              if (!slugManual) setSlug(slugDe(e.target.value));
            }}
            placeholder="Ex.: 5 ideias de presente para o Dia dos Professores"
          />
        </label>
        <label className="pn-campo">
          Endereço
          <span className="pn-slug">
            <span>/blog/</span>
            <input
              name="slug"
              maxLength={80}
              value={slug}
              onChange={(e) => {
                setSlugManual(true);
                setSlug(slugDe(e.target.value));
              }}
            />
          </span>
        </label>
        <label className="pn-campo">
          Resumo (aparece na lista e no Google)
          <textarea name="resumo" rows={2} maxLength={300} defaultValue={inicial.resumo} />
        </label>
        <div className="pn-grid">
          <fieldset className="pn-tipos">
            <legend>Quem pode ler</legend>
            <label>
              <input type="radio" name="publico" value="publico" defaultChecked={inicial.publico !== "revendedores"} />
              <span>Todo mundo (/blog)</span>
            </label>
            <label>
              <input type="radio" name="publico" value="revendedores" defaultChecked={inicial.publico === "revendedores"} />
              <span>Só revendedores</span>
            </label>
          </fieldset>
          <div className="pn-campo">
            Capa (opcional)
            <div className="pn-capa">
              {capa ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={capa} alt="" />
              ) : (
                <span className="pn-capa__vazia">sem capa</span>
              )}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <label className="pn-btn pn-btn--linha">
                  {capa ? "Trocar" : "Escolher imagem"}
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => enviar(e.target.files?.[0], "capa")} />
                </label>
                {capa && (
                  <button type="button" className="pn-btn pn-btn--linha" onClick={() => setCapa("")}>
                    Tirar
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pn-card pn-editor__caixa">
        {editor && <Barra editor={editor} enviando={enviando} onImagem={(f) => enviar(f, "texto")} />}
        <EditorContent editor={editor} />
      </div>

      {erro && (
        <p role="alert" className="pn-aviso">
          {erro}
        </p>
      )}
      {aviso && (
        <p role="status" className="pn-aviso pn-aviso--ok">
          {aviso}
        </p>
      )}

      <div className="pn-editor__acoes">
        <button type="submit" value="publicado" className="pn-btn pn-btn--laranja" disabled={pendente || enviando}>
          {pendente ? "Salvando…" : publicado ? "Salvar e manter publicado" : "Publicar"}
        </button>
        <button type="submit" value="rascunho" className="pn-btn pn-btn--linha" disabled={pendente || enviando}>
          {publicado ? "Tirar do ar (voltar a rascunho)" : "Salvar rascunho"}
        </button>
        {inicial.id && (
          <a className="pn-btn pn-btn--linha" href={`/painel/blog/ler/${slug}`} target="_blank" rel="noreferrer">
            Ver como fica
          </a>
        )}
        {inicial.id && (
          <button
            type="button"
            className="pn-btn pn-btn--linha pn-btn--perigo"
            disabled={pendente}
            onClick={() => {
              if (!window.confirm("Apagar este post de vez? As imagens dele também são apagadas.")) return;
              start(async () => {
                const r = await apagarPost(inicial.id!);
                if (r.erro) setErro(r.erro);
                else router.replace("/painel/blog");
              });
            }}
          >
            Apagar
          </button>
        )}
      </div>
    </form>
  );
}

function Barra({ editor, enviando, onImagem }: { editor: TipTap; enviando: boolean; onImagem: (f: File | undefined) => void }) {
  const ativo = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      ul: e.isActive("bulletList"),
      ol: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      link: e.isActive("link"),
      desfazer: e.can().undo(),
      refazer: e.can().redo(),
    }),
  });
  const c = () => editor.chain().focus();
  const botoes: [string, string, boolean, () => void][] = [
    ["B", "Negrito", ativo.bold, () => c().toggleBold().run()],
    ["I", "Itálico", ativo.italic, () => c().toggleItalic().run()],
    ["U", "Sublinhado", ativo.underline, () => c().toggleUnderline().run()],
    ["Título", "Título de seção", ativo.h2, () => c().toggleHeading({ level: 2 }).run()],
    ["Subtítulo", "Subtítulo", ativo.h3, () => c().toggleHeading({ level: 3 }).run()],
    ["• Lista", "Lista com marcadores", ativo.ul, () => c().toggleBulletList().run()],
    ["1. Lista", "Lista numerada", ativo.ol, () => c().toggleOrderedList().run()],
    ["“ Citação", "Citação", ativo.quote, () => c().toggleBlockquote().run()],
    [
      "Link",
      "Link",
      ativo.link,
      () => {
        if (ativo.link) return c().unsetLink().run();
        const url = window.prompt("Endereço do link (https://…)");
        if (url) c().extendMarkRange("link").setLink({ href: url }).run();
      },
    ],
  ];
  return (
    // onMouseDown: clicar na barra não pode tirar o cursor do texto.
    <div className="pn-barra" role="toolbar" aria-label="Formatação" onMouseDown={(e) => {
      if ((e.target as HTMLElement).closest("button")) e.preventDefault();
    }}>
      {botoes.map(([rotulo, titulo, on, acao]) => (
        <button key={titulo} type="button" title={titulo} aria-label={titulo} aria-pressed={on} onClick={acao} className={`pn-barra__b pn-barra__b--${rotulo.length === 1 ? rotulo.toLowerCase() : "txt"}`}>
          {rotulo}
        </button>
      ))}
      <label className="pn-barra__b pn-barra__b--txt" title="Imagem" aria-disabled={enviando}>
        {enviando ? "Enviando…" : "Imagem"}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden disabled={enviando} onChange={(e) => { onImagem(e.target.files?.[0]); e.target.value = ""; }} />
      </label>
      <span className="pn-barra__sep" />
      <button type="button" className="pn-barra__b pn-barra__b--txt" disabled={!ativo.desfazer} onClick={() => c().undo().run()} title="Desfazer" aria-label="Desfazer">
        ↶
      </button>
      <button type="button" className="pn-barra__b pn-barra__b--txt" disabled={!ativo.refazer} onClick={() => c().redo().run()} title="Refazer" aria-label="Refazer">
        ↷
      </button>
    </div>
  );
}
