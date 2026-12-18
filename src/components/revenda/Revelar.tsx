"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Liga as revelações ao rolar da página /revenda.
 * Só marca `.rv-js` na raiz depois de montar: sem JS, nada fica escondido.
 * Cada elemento com `data-reveal` ganha `.is-in` quando entra na tela (uma vez).
 */
export function Revelar() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".rv");
    if (!root) return;
    let pending = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    let raf = 0;

    // Revela tudo que já chegou a 88% da altura da tela, inclusive o que foi
    // "pulado" numa rolagem rápida ou está fora da tela numa faixa lateral.
    const check = () => {
      raf = 0;
      const limit = window.innerHeight * 0.88;
      pending = pending.filter((el) => {
        if (el.getBoundingClientRect().top > limit) return true;
        el.classList.add("is-in");
        return false;
      });
      if (!pending.length) stop();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    root.classList.add("rv-js");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      stop();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}

/** Número que conta de 0 até `to` quando aparece na tela (fica parado com "reduzir movimento"). */
export function ContaAte({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1100;
        const tick = (now: number) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 4); // ease-out
          setN(Math.round(eased * to));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {n}
        {suffix}
      </span>
      <span className="rv-sr">
        {to}
        {suffix}
      </span>
    </>
  );
}
