"use client";

import { useEffect } from "react";

// Registra o service worker gerado pelo next-pwa (register: false no next.config.js,
// porque no App Router ele não registra sozinho). Só em produção: no dev não existe /sw.js.
//
// Na primeira visita a página chegou antes do worker existir e não passou pelo cache.
// Por isso, com o worker pronto, busca a página atual de novo e a guarda em "paginas",
// para ela abrir sem internet. Respostas com erro ou redirecionadas (ex.: para /login) ficam de fora.
export function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    async function registrar() {
      try {
        await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;

        const endereco = window.location.href.split("#")[0];
        const resposta = await fetch(endereco, { credentials: "same-origin" });
        if (resposta.ok && !resposta.redirected) {
          const cache = await caches.open("paginas");
          await cache.put(endereco, resposta);
        }
      } catch (erro) {
        console.warn("Service worker não registrado:", erro);
      }
    }

    registrar();
  }, []);

  return null;
}
