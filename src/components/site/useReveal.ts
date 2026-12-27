import { useEffect, type RefObject } from "react";

/** Quanto do bloco precisa estar na tela para o efeito começar. */
const NORMAL = 0.12;
/** Gráfico e número que gira esperam metade aparecer. Senão, no celular, o efeito acaba antes de a pessoa ver. */
const LATE = 0.5;

/** Bloco que ainda não chegou na tela recebe a classe aa-wait, e perde quando chega. */
const watch = (blocks: HTMLElement[], threshold: number, rootMargin?: string) => {
  const waiting = blocks.filter((el) => {
    const { top, height } = el.getBoundingClientRect();
    return top + height * threshold > window.innerHeight;
  });
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove("aa-wait");
        observer.unobserve(entry.target);
      }),
    { threshold, rootMargin },
  );
  waiting.forEach((el) => {
    el.classList.add("aa-wait");
    observer.observe(el);
  });
  return () => {
    observer.disconnect();
    waiting.forEach((el) => el.classList.remove("aa-wait"));
  };
};

/**
 * Faz os blocos .aa-rv aparecerem conforme a pessoa rola a página. O que se move está em effects.css.
 * O bloco já nasce visível: só o que está fora da tela é escondido, e só depois que o
 * JavaScript carregou. Quem lê sem JavaScript vê tudo.
 */
export const useReveal = (rootRef: RefObject<HTMLElement>) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const find = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
    const stop = [
      watch(find(".aa-rv:not(.aa-late)"), NORMAL, "0px 0px -5% 0px"),
      watch(find(".aa-late"), LATE),
    ];
    return () => stop.forEach((end) => end());
  }, [rootRef]);
};
