"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video Background Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Gradient overlay simulating video bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-mazal-blue via-mazal-blue/90 to-mazal-dark" />
        {/* Fundo mobile - acima do gradiente */}
        <img
          src="/fundoparacelular.png"
          alt="Fundo da home mobile"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 pointer-events-none select-none md:hidden"
          style={{ zIndex: 1 }}
        />
        {/* Fundo desktop - acima do gradiente */}
        <img
          src="/logo_mazal_painel.png"
          alt="Logo Mazal Painel"
          className="absolute inset-0 hidden w-full h-full object-cover object-center opacity-50 pointer-events-none select-none md:block"
          style={{ zIndex: 1 }}
        />
        {/* Animated eye pattern circles */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full border border-mazal-sky/20"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full border border-mazal-orange/10"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/5"
        />
        {/* Eye pupil center */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-mazal-sky/10 blur-3xl"
        />
      </div>
    </section>
  );
}
