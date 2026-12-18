"use client";

import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Rasgo } from "./Rasgo";

type Produto = {
  label: string;
  /** Nome no singular, pro texto alternativo da foto. */
  singular: string;
  word: string;
  bg: string;
  fg: string;
  ghost: string;
  /** Fundo escuro: as abas ativas ficam claras. */
  dark: boolean;
  tagline: string;
  models: { name: string; img: string }[];
};

const PRODUTOS: Produto[] = [
  {
    label: "Canecas",
    singular: "Caneca",
    word: "CANECA",
    bg: "#00348f",
    fg: "#fef9ef",
    ghost: "rgba(254,249,239,0.10)",
    dark: true,
    tagline: "Pro café de todo dia, com a cara de quem ganha. Cada modelo sai com arte exclusiva.",
    models: [
      { name: "Clássica", img: "/revenda/caneca-classica.jpg" },
      { name: "De chopp", img: "/revenda/caneca-chopp.jpg" },
      { name: "Com colher", img: "/revenda/caneca-colher.jpg" },
      { name: "Coração", img: "/revenda/caneca-coracao.jpg" },
      { name: "De alumínio", img: "/revenda/caneca-aluminio.jpg" },
    ],
  },
  {
    label: "Almofadas",
    singular: "Almofada",
    word: "ALMOFADA",
    bg: "#1f1f22",
    fg: "#fef9ef",
    ghost: "rgba(254,249,239,0.08)",
    dark: true,
    tagline: "Abraço em forma de presente: foto, frase ou arte única, do jeito que o cliente quiser.",
    models: [
      { name: "Quadrada 20×20 / 30×30", img: "/revenda/almofada-quadrada.jpg" },
      { name: "Retangular 20×30", img: "/revenda/almofada-retangular.jpg" },
      { name: "Coração 35×30", img: "/revenda/almofada-coracao.jpg" },
    ],
  },
  {
    label: "Chaveiros",
    singular: "Chaveiro",
    word: "CHAVEIRO",
    bg: "#fef9ef",
    fg: "#00348f",
    ghost: "rgba(0,52,143,0.07)",
    dark: false,
    tagline: "Lembrancinha pequena que vai junto pra todo lado. Ótimo pra vender em quantidade.",
    models: [{ name: "Almofadinha", img: "/revenda/chaveiro-almofadinha.png" }],
  },
  {
    label: "Chinelos",
    singular: "Chinelo",
    word: "CHINELO",
    bg: "#17c3b2",
    fg: "#0b2b28",
    ghost: "rgba(11,43,40,0.10)",
    dark: false,
    tagline: "Pro bloco, pra festa ou pro time inteiro igualzinho. Escolhe a cor e a gente faz a arte.",
    models: [
      { name: "Azul royal", img: "/revenda/chinelo-azul.jpg" },
      { name: "Vermelho", img: "/revenda/chinelo-vermelho.jpg" },
      { name: "Pink", img: "/revenda/chinelo-pink.jpg" },
      { name: "Amarelo", img: "/revenda/chinelo-amarelo.jpg" },
    ],
  },
  {
    label: "Squeezes",
    singular: "Squeeze",
    word: "SQUEEZE",
    bg: "#00348f",
    fg: "#fef9ef",
    ghost: "rgba(254,249,239,0.10)",
    dark: true,
    tagline: "Pra academia, escola e trabalho, com nome e tudo. Leve, prático e do jeito do cliente.",
    models: [
      { name: "Com tampa e mosquetão", img: "/revenda/squeeze-mosquetao.jpg" },
      { name: "Opções de tampa", img: "/revenda/squeeze-tampas.jpg" },
    ],
  },
];

type Indicador = { x: number; y: number; w: number; h: number };

export function VitrineProdutos() {
  const [tab, setTab] = useState(0);
  const [model, setModel] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState<Indicador | null>(null);
  const [indReady, setIndReady] = useState(false);

  const p = PRODUTOS[tab];
  const n = p.models.length;
  const cur = p.models[Math.min(model, n - 1)];
  const go = (delta: number) => setModel((m) => (m + delta + n) % n);

  // Mede a aba ativa pra posicionar a pílula que desliza por baixo.
  const medir = useCallback(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!el) return;
    setInd({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  }, []);

  useLayoutEffect(() => {
    medir();
  }, [tab, medir]);

  useLayoutEffect(() => {
    const track = tabsRef.current;
    if (!track) return;
    const ro = new ResizeObserver(medir);
    ro.observe(track);
    // A primeira posição entra sem animar; só depois liga a transição.
    const raf = requestAnimationFrame(() => setIndReady(true));
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [medir]);

  const activeBg = p.dark ? "#fef9ef" : "#00348f";
  const activeFg = p.dark ? "#00348f" : "#fef9ef";

  return (
    <>
      <Rasgo id="0" line="A" ghost="C" seed={2} color={p.bg} />

      <section
        aria-label="O que você vai vender"
        className="rv-prod"
        style={{ background: p.bg, color: p.fg, ["--rv-focus" as string]: p.fg }}
      >
        <div key={p.word} aria-hidden="true" className="rv-prod__ghost rv-hand" style={{ color: p.ghost }}>
          {p.word}
        </div>

        <div className="rv-wrap rv-prod__inner">
          <div className="rv-prod__head">
            <h2 className="rv-h2">O que você vai vender</h2>
            <span className="rv-pill rv-mono">✦ Catálogo novo todo mês</span>
          </div>

          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Produtos"
            className="rv-tabs"
            style={{ background: p.dark ? "rgba(254,249,239,0.12)" : "rgba(0,0,0,0.07)" }}
          >
            {ind && (
              <span
                aria-hidden="true"
                className={`rv-tabs__ind${indReady ? " is-ready" : ""}`}
                style={{
                  width: ind.w,
                  height: ind.h,
                  transform: `translate(${ind.x}px, ${ind.y}px)`,
                  background: activeBg,
                }}
              />
            )}
            {PRODUTOS.map((x, i) => {
              const active = i === tab;
              return (
                <button
                  key={x.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className="rv-tab"
                  onClick={(e) => {
                    setTab(i);
                    setModel(0);
                    // No celular as abas rolam: traz a escolhida pra dentro da faixa.
                    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    e.currentTarget.scrollIntoView({
                      block: "nearest",
                      inline: "nearest",
                      behavior: calm ? "auto" : "smooth",
                    });
                  }}
                  style={{
                    // Antes de medir (sem JS), a própria aba pinta o fundo.
                    background: active && !ind ? activeBg : "transparent",
                    color: active ? activeFg : p.fg,
                  }}
                >
                  {x.label}
                </button>
              );
            })}
          </div>

          <div className="rv-prod__body">
            <div className="rv-prod__info">
              <span className="rv-mono" style={{ fontSize: 15, letterSpacing: "0.04em" }}>
                MODELO {Math.min(model, n - 1) + 1} DE {n}
              </span>
              <p key={cur.img} className="rv-prod__name rv-hand rv-swap" aria-live="polite">
                {cur.name}
              </p>
              <p key={p.label} className="rv-prod__tagline rv-swap" style={{ fontSize: 18, lineHeight: 1.5 }}>
                {p.tagline}
              </p>
            </div>

            <div className="rv-prod__stage">
              <div className="rv-prod__circle">
                {/* Todas as fotos ficam montadas e trocam por crossfade: sem piscada branca. */}
                {PRODUTOS.flatMap((prod) =>
                  prod.models.map((m) => {
                    const current = m.img === cur.img;
                    return (
                      <Image
                        key={m.img}
                        src={m.img}
                        alt={current ? `${prod.singular} ${m.name}` : ""}
                        aria-hidden={!current}
                        fill
                        sizes="(max-width: 550px) 80vw, 440px"
                        className={`rv-prod__img${current ? " is-current" : ""}`}
                      />
                    );
                  }),
                )}
              </div>
            </div>
            <div className="rv-prod__models">
              <span className="rv-mono" style={{ fontSize: 15 }}>
                MODELOS
              </span>
              <div className="rv-models-row">
                {p.models.map((m, i) => (
                  <button
                    key={m.img}
                    type="button"
                    className="rv-model"
                    aria-pressed={i === model}
                    onClick={() => setModel(i)}
                  >
                    <span className="rv-model__thumb">
                      <Image src={m.img} alt="" fill sizes="56px" />
                    </span>
                    <span className="rv-model__name">{m.name}</span>
                  </button>
                ))}
              </div>
              {n > 1 && (
                <div className="rv-arrows">
                  <button type="button" className="rv-arrow" aria-label="Modelo anterior" onClick={() => go(-1)}>
                    <Seta dir="left" />
                  </button>
                  <button type="button" className="rv-arrow" aria-label="Próximo modelo" onClick={() => go(1)}>
                    <Seta dir="right" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="rv-arrows-row">
            <span className="rv-mono">
              arte exclusiva !Creative em todos os modelos · e o que mais vier por aí
            </span>
          </div>
        </div>
      </section>

      <Rasgo id="2" line="B" ghost="A" seed={16} color="#ffffff" background={p.bg} />
    </>
  );
}

function Seta({ dir }: { dir: "left" | "right" }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {dir === "left" ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}
