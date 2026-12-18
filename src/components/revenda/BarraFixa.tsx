"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";

// Barra de ação presa no rodapé da tela, só no celular (o CSS esconde no
// desktop). Aparece depois que o botão do topo sai da tela e some quando o
// formulário de cadastro está visível, para não cobrir os campos.
export function BarraFixa() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const topo = document.querySelector(".rv-hero__cta");
    const form = document.getElementById("cadastro");
    if (!topo || !form) return;
    let topoNaTela = true;
    let formNaTela = false;
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.target === topo) topoNaTela = e.isIntersecting;
        if (e.target === form) formNaTela = e.isIntersecting;
      }
      setVisivel(!topoNaTela && !formNaTela);
    });
    obs.observe(topo);
    obs.observe(form);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="rv-barra" data-visivel={visivel ? "" : undefined} aria-hidden={!visivel} inert={!visivel}>
      <a className="rv-btn rv-barra__cta" href="#cadastro">
        Quero revender
      </a>
      <a
        className="rv-barra__whats"
        href={whatsappLink("Oi! Quero saber mais sobre a revenda !Creative.")}
        aria-label="Falar no WhatsApp"
      >
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      </a>
    </div>
  );
}
