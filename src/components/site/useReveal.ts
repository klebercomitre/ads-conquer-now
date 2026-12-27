import { useEffect, type RefObject } from "react";

/**
 * Faz os blocos .aa-rv aparecerem conforme a pessoa rola a página.
 * O bloco já nasce visível: só o que está fora da tela é escondido, e só depois que o
 * JavaScript carregou. Quem lê sem JavaScript vê tudo.
 */
export const useReveal = (rootRef: RefObject<HTMLElement>) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = Array.from(root.querySelectorAll<HTMLElement>(".aa-rv")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("aa-wait");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );
    waiting.forEach((el) => {
      el.classList.add("aa-wait");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((el) => el.classList.remove("aa-wait"));
    };
  }, [rootRef]);
};
