"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { linkWhatsApp } from "@/data/site";
import { IconeZap } from "./lab/BotaoWhatsApp";

// Botão fixo no canto da tela. Aparece depois que a pessoa rola um pouco a página.
export default function WhatsAppFlutuante() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const verificar = () => setVisivel(window.scrollY > 400);
    verificar();
    window.addEventListener("scroll", verificar, { passive: true });
    return () => window.removeEventListener("scroll", verificar);
  }, []);

  return (
    <AnimatePresence>
      {visivel && (
        <motion.a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-[#25d366] p-4 text-tinta shadow-[0_18px_40px_-12px_rgba(37,211,102,0.55)] transition-transform hover:-translate-y-1 md:bottom-8 md:right-8"
        >
          <IconeZap />
          <span className="rotulo hidden font-semibold md:inline">Fale comigo</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
