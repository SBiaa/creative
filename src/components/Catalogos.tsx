import { whatsappLink } from "@/lib/site";
import { PhotoSlot } from "./ui";

export function Catalogos() {
  return (
    <section id="catalogos" className="container section-catalogos">
      <div className="section-head">
        <div className="section-head__text">
          <h2 className="h2">
            Folheie os <em>catálogos</em>
          </h2>
          <p className="lead">
            Um catálogo novo todo mês. É ele que você mostra pros seus clientes.
          </p>
        </div>
        <div className="stamp">novo todo mês</div>
      </div>

      <div className="catalog-grid">
        <div className="catalog">
          <div className="cover cover--blue">
            <div className="cover__ribbon">NOVO</div>
            <div className="cover__kicker" style={{ color: "#D6E0F5" }}>
              catálogo · dezembro
            </div>
            <div className="cover__title">
              Kits de <span style={{ color: "#ff8d0b" }}>fim de ano</span>
            </div>
            <PhotoSlot
              className="cover__slot"
              label="Capa do catálogo"
              bg="#1D4BA0"
              color="#D6E0F5"
            />
          </div>
          <a className="btn btn--orange btn--sm" href="#cadastro">
            Receber o catálogo de dezembro
          </a>
        </div>

        <div className="catalog">
          <div className="cover cover--ink">
            <div className="cover__kicker" style={{ color: "#D9D4C8" }}>
              catálogo · empresas
            </div>
            <div className="cover__title">
              Onboarding e <span style={{ color: "#17c3b2" }}>brindes</span>
            </div>
            <PhotoSlot
              className="cover__slot"
              label="Capa do catálogo"
              bg="#2E2E36"
              color="#D9D4C8"
            />
          </div>
          <a
            className="btn btn--outline btn--sm"
            href={whatsappLink("Oi! Tenho uma empresa e quero ver o catálogo de kits e brindes da !Creative.")}
          >
            Pedir o catálogo empresas no WhatsApp
          </a>
        </div>

        <div className="catalog">
          <div className="cover cover--soon">
            <svg
              aria-hidden="true"
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#00348f"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M3 10h18M8 3v4M16 3v4" />
              <path d="M12 13.5l.9 1.9 2.1.3-1.5 1.4.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.4 2.1-.3z" />
            </svg>
            <div className="cover__title">Próximo mês</div>
            <div className="cover__kicker">coleção nova em breve</div>
          </div>
          <a className="btn btn--outline btn--sm" href="#cadastro">
            Quero receber o próximo primeiro
          </a>
        </div>
      </div>
    </section>
  );
}
