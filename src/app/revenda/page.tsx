import type { Metadata } from "next";
import Link from "next/link";
import { FormCadastro } from "@/components/revenda/FormCadastro";
import { ContaAte, Revelar } from "@/components/revenda/Revelar";
import { Rasgo } from "@/components/revenda/Rasgo";
import { VitrineProdutos } from "@/components/revenda/VitrineProdutos";
import { site, whatsappLink } from "@/lib/site";
import "./revenda.css";

export const metadata: Metadata = {
  title: "Seja revendedor(a) !Creative — presente exclusivo, só você",
  description:
    "Revenda canecas, almofadas, chaveiros, chinelos e squeezes com arte exclusiva. Catálogo novo todo mês e a partir de 20% de lucro por pedido.",
};

const LUCRO_PCT = 20;
const LUCRO = `${LUCRO_PCT}%`;

const PASSOS = [
  { titulo: "Faz seu cadastro", texto: "Leva 1 minuto e o contato é pelo WhatsApp.", rot: -1.2 },
  { titulo: "Recebe o catálogo do mês", texto: "Chega digital, já pronto pra mandar pros clientes.", rot: 1 },
  { titulo: "Mostra e vende", texto: "Pra família, amigos, trabalho, grupo da escola…", rot: -0.8 },
  { titulo: "Ganha sua parte", texto: `A partir de ${LUCRO} de lucro em cada pedido.`, rot: 1.3 },
];

const MOTIVOS = [
  {
    titulo: "Arte única",
    texto:
      "A gente pega o tema genérico e transforma em algo criativo de verdade. É isso que faz o cliente parar de rolar o catálogo.",
    traco: "M2,6 C60,2 120,8 180,4 S260,7 298,3",
  },
  {
    titulo: "Novidade todo mês",
    texto:
      "Datas especiais, coleções temáticas e lançamentos dão sempre um motivo pra chamar o cliente de novo.",
    traco: "M2,4 C70,8 130,2 190,6 S262,3 298,7",
  },
  {
    titulo: "Cliente em todo lugar",
    texto:
      "Aniversário, Dia das Mães, volta às aulas, lembrancinha… presente personalizado tem saída o ano inteiro.",
    traco: "M2,7 C50,3 110,6 170,3 S250,8 298,4",
  },
];

// Respostas entre [colchetes] ainda precisam ser definidas antes de publicar.
const FAQ = [
  { q: "Preciso pagar pra começar?", a: "[Não, o cadastro é gratuito / explicar a taxa, se houver]" },
  { q: "Tem pedido mínimo?", a: "[Definir]" },
  { q: "Como o cliente paga?", a: "Por Pix ou em dinheiro." },
  { q: "Quanto tempo demora a produção?", a: "[X dias úteis depois da confirmação do pedido]" },
  { q: "Como o produto chega?", a: "[Entrega / retirada / envio, e onde]" },
  { q: "Preciso ter estoque?", a: "Não. Você vende pelo catálogo e a gente produz por encomenda." },
];

export default function RevendaPage() {
  return (
    <div className="rv">
      <header className="rv-wrap rv-hdr">
        <Link href="/" className="rv-logo" aria-label="!Creative studio, página inicial">
          <span className="rv-logo__word rv-hand">
            <span style={{ color: "#ff8d0b" }}>!</span>Creative
          </span>
          <span className="rv-logo__studio rv-mono">studio</span>
        </Link>
        <a className="rv-btn rv-hdr-cta" href="#cadastro">
          Quero revender
        </a>
      </header>

      <main>
        {/* HERO */}
        <section className="rv-wrap rv-hero">
          <div className="rv-hero__text">
            <p className="rv-eyebrow rv-mono rv-in" style={i(0)}>
              REVENDA !CREATIVE<span className="rv-eyebrow__extra"> · CATÁLOGO NOVO TODO MÊS</span>
            </p>
            <h1 className="rv-h1 rv-hand rv-in" style={i(1)}>
              Caneca de esquina todo mundo vende. Presente <span className="rv-h1__mark">exclusivo</span>, só
              você.
            </h1>
            <p className="rv-lead rv-in" style={i(2)}>
              Seja revendedor(a) da !Creative studio. Todo mês você recebe um catálogo novo de canecas,
              almofadas, chinelos e muito mais, com arte criativa que não se acha em qualquer lugar. Você
              mostra, vende e lucra.
            </p>
            <div className="rv-hero__cta rv-in" style={i(3)}>
              <a className="rv-btn" href="#cadastro">
                Quero revender
              </a>
              <span className="rv-underline rv-mono">a partir de {LUCRO} de lucro por pedido</span>
            </div>
          </div>
          <HeroCanecas />
        </section>

        <VitrineProdutos />

        {/* COMO FUNCIONA */}
        <section className="rv-white" aria-labelledby="rv-como">
          <div className="rv-wrap rv-steps-wrap">
            <h2 id="rv-como" className="rv-h2" style={{ color: "#00348f" }}>
              Como funciona
            </h2>
            <p className="rv-swipe-hint rv-mono">arrasta pro lado →</p>
            <ol className="rv-steps" aria-label="Passos">
              {PASSOS.map((p, idx) => (
                <li
                  key={p.titulo}
                  className="rv-step"
                  data-reveal
                  style={{ ...i(idx), ["--rot" as string]: `${p.rot}deg` }}
                >
                  <span className="rv-step__n rv-hand">{idx + 1}</span>
                  <strong>{p.titulo}</strong>
                  <span>{p.texto}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Rasgo id="1" line="C" ghost="B" seed={9} color="#fef9ef" background="#ffffff" />

        {/* QUANTO GANHA */}
        <section className="rv-wrap rv-earn" aria-label="Quanto você ganha">
          <div className="rv-earn__card" data-reveal>
            <div style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="rv-mono" style={{ fontSize: 16 }}>
                QUANTO VOCÊ GANHA
              </span>
              <span className="rv-earn__big rv-hand">
                <ContaAte to={LUCRO_PCT} suffix="%" />
              </span>
              <span style={{ fontSize: 20 }}>de lucro por pedido, no mínimo.</span>
            </div>
            <div style={{ flex: "1 1 420px", display: "flex", flexDirection: "column", gap: 16 }}>
              <p style={{ fontSize: 22 }}>
                Vendeu <strong>R$ 100</strong> em produtos? <strong style={{ color: "#ff8d0b" }}>R$ 20</strong>{" "}
                ficam com você. Quanto mais vende, mais ganha.
              </p>
              <p className="rv-earn__note rv-mono">
                [Como e quando o revendedor recebe — ex.: repasse por Pix toda semana]
              </p>
            </div>
          </div>
        </section>

        <Rasgo id="3" line="A" ghost="C" seed={23} color="#00348f" />

        {/* POR QUE */}
        <section className="rv-blue" aria-labelledby="rv-porque">
          <div className="rv-wrap rv-why">
            <h2
              id="rv-porque"
              className="rv-h2"
              style={{ fontSize: "clamp(40px, 10vw, 60px)", transform: "rotate(-1deg)", maxWidth: 900 }}
            >
              Você não vende caneca. Vende <span style={{ color: "#ff8d0b" }}>o presente que ninguém mais tem.</span>
            </h2>
            <div className="rv-why__grid">
              {MOTIVOS.map((m, idx) => (
                <div key={m.titulo} className="rv-why__item" data-reveal style={i(idx)}>
                  <svg aria-hidden="true" viewBox="0 0 300 10" preserveAspectRatio="none">
                    <path d={m.traco} stroke="#ff8d0b" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                  <strong>{m.titulo}</strong>
                  <span>{m.texto}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Rasgo id="4" line="C" ghost="B" seed={30} color="#ffffff" background="#00348f" />

        {/* FAQ */}
        <section className="rv-white" aria-labelledby="rv-faq">
          <div className="rv-wrap rv-faq">
            <h2 id="rv-faq" className="rv-h2" style={{ color: "#00348f" }}>
              Perguntas frequentes
            </h2>
            <dl>
              {FAQ.map((f, idx) => (
                <div key={f.q} data-reveal style={i(idx % 2)}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Rasgo id="5" line="B" ghost="A" seed={37} color="#00348f" background="#ffffff" />

        {/* CADASTRO */}
        <section id="cadastro" className="rv-blue">
          <div className="rv-wrap rv-signup">
            <div className="rv-signup__text">
              <h2 className="rv-h2">
                Bora fazer parte do <span style={{ color: "#ff8d0b" }}>!Creative</span>?
              </h2>
              <p style={{ fontSize: 20 }}>
                Deixa seu nome e WhatsApp que a gente te manda o catálogo do mês e explica tudo direitinho.
              </p>
            </div>
            <FormCadastro />
          </div>
        </section>

        <Rasgo id="6" line="A" ghost="C" seed={44} color="#1f1f22" background="#00348f" />
      </main>

      <footer className="rv-footer">
        <div className="rv-wrap rv-footer__inner">
          <span className="rv-hand" style={{ fontSize: 30 }}>
            <span style={{ color: "#ff8d0b" }}>!</span>Creative{" "}
            <span className="rv-mono" style={{ fontSize: 15 }}>
              studio
            </span>
          </span>
          <span style={{ fontSize: 16 }}>presentes criativos, de verdade.</span>
          <span className="rv-mono" style={{ fontSize: 15 }}>
            <a href={`https://instagram.com/${site.instagramHandle}`}>@{site.instagramHandle}</a> ·{" "}
            <a href={whatsappLink()}>WhatsApp {site.phoneLabel}</a> ·{" "}
            <Link href="/entrar">Área do revendedor</Link>
          </span>
        </div>
      </footer>
      <Revelar />
    </div>
  );
}

/** Atraso escalonado das animações (70–80ms por item, via --i no CSS). */
function i(n: number) {
  return { ["--i" as string]: n };
}

/** Caneca genérica x caneca !Creative, desenhadas em SVG. */
function HeroCanecas() {
  return (
    <div className="rv-hero__art">
      <svg aria-hidden="true" viewBox="0 0 400 360" className="rv-hero__blob">
        <path
          d="M206,18 C292,10 372,64 386,150 C400,236 352,318 262,342 C172,366 74,330 34,252 C-6,174 22,80 96,44 C130,27 168,21 206,18 Z"
          fill="#ffe3c2"
        />
        <path d="M300,60 C350,86 372,140 360,190" fill="none" stroke="#17c3b2" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <figure className="rv-mug rv-mug--generic">
        <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M110 55 q30 0 30 25 t-30 25" fill="none" stroke="#9a9a9a" strokeWidth="10" />
          <rect x="20" y="30" width="95" height="105" rx="10" fill="#c8c8c8" stroke="#9a9a9a" strokeWidth="4" />
          <text x="67" y="90" textAnchor="middle" fontFamily="sans-serif" fontSize="14" fill="#555">
            BOM DIA
          </text>
        </svg>
        <figcaption className="rv-mono" style={{ color: "#555" }}>
          a genérica
        </figcaption>
      </figure>
      <figure className="rv-mug rv-mug--exclusive">
        <span className="rv-mug__badge rv-mono">EXCLUSIVA</span>
        <svg width="210" height="210" viewBox="0 0 150 150" aria-hidden="true">
          <path d="M110 55 q32 0 32 25 t-32 25" fill="none" stroke="#00348f" strokeWidth="10" />
          <rect x="18" y="25" width="97" height="112" rx="10" fill="#00348f" />
          <circle cx="40" cy="48" r="10" fill="#17c3b2" />
          <path d="M28 120 q20 -22 40 0 t40 0" fill="none" stroke="#ff8d0b" strokeWidth="6" />
          <text x="66" y="98" textAnchor="middle" fontFamily="var(--font-display), cursive" fontSize="48" fill="#fef9ef">
            <tspan fill="#ff8d0b">!</tspan>C
          </text>
        </svg>
        <figcaption className="rv-mono" style={{ color: "#00348f" }}>
          a !Creative
        </figcaption>
      </figure>
    </div>
  );
}
