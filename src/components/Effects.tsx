"use client";

import { useEffect } from "react";

// Todos os efeitos de scroll/hover da página. Não renderiza nada: só liga comportamento ao DOM do servidor.
export default function Effects() {
  useEffect(() => {
    const $ = <T extends Element>(s: string) => [...document.querySelectorAll<T>(s)];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const undo: (() => void)[] = [];

    // cascata dos grids
    $(".stag").forEach((g) => [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))));

    // revelar seções ao rolar
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    $(".reveal").forEach((el) => (calm ? el.classList.add("in") : io.observe(el)));
    undo.push(() => io.disconnect());

    // vídeos tocam só quando visíveis; clique liga/desliga o som
    const vo = new IntersectionObserver(
      (es) => es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting && !calm) v.play().catch(() => {});
        else v.pause();
      }),
      { threshold: 0.5 },
    );
    $<HTMLVideoElement>(".vgrid video").forEach((v) => {
      vo.observe(v);
      v.onclick = () => { v.muted = !v.muted; };
    });
    undo.push(() => vo.disconnect());

    if (calm) return () => undo.forEach((f) => f());

    const lead = document.querySelector(".lead")!;
    const words = $(".lead .w");
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const nav = document.querySelector(".nav")!;
    const par = $<HTMLElement>(".b img, .who-grid img");

    // contador do cartão terracota
    const st = document.querySelector<HTMLElement>("[data-count]");
    if (st) {
      const to = Number(st.dataset.count);
      let raf = 0;
      const so = new IntersectionObserver(([e], o) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        let t0 = 0;
        const f = (t: number) => {
          t0 ||= t;
          const p = Math.min((t - t0) / 1200, 1);
          st.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
          if (p < 1) raf = requestAnimationFrame(f);
        };
        st.textContent = "0";
        raf = requestAnimationFrame(f);
      }, { threshold: 0.6 });
      so.observe(st);
      undo.push(() => { so.disconnect(); cancelAnimationFrame(raf); st.textContent = String(to); });
    }

    // scroll: hero, frase, parallax e cabeçalho
    let lastY = 0, ticking = false;
    const frame = () => {
      ticking = false;
      const y = scrollY, vh = innerHeight;
      const hp = Math.min(y / vh, 1);
      hero.style.setProperty("--ws", String(1 + hp * 0.35));
      hero.style.setProperty("--wo", String(1 - hp * 0.9));
      hero.style.setProperty("--py", `${y * 0.12}px`);
      const r = lead.getBoundingClientRect();
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const n = Math.round(p * 1.15 * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
      par.forEach((im) => {
        const b = im.getBoundingClientRect();
        if (b.bottom < 0 || b.top > vh) return;
        const k = (b.top + b.height / 2 - vh / 2) / vh;
        im.style.setProperty("--ty", `${(-k * 26).toFixed(1)}px`);
        if (!im.closest(".b")) im.style.transform = `translateY(${(-k * 22).toFixed(1)}px) scale(1.06)`;
      });
      nav.classList.toggle("hide", y > lastY && y > 160);
      lastY = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", frame);
    frame();
    undo.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", frame); });

    // botões com efeito ímã
    if (matchMedia("(hover:hover)").matches) {
      $<HTMLElement>(".btn").forEach((b) => {
        b.onmousemove = (e) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        };
        b.onmouseleave = () => { b.style.transform = ""; };
        undo.push(() => { b.onmousemove = b.onmouseleave = null; b.style.transform = ""; });
      });
    }

    return () => undo.forEach((f) => f());
  }, []);

  return null;
}
