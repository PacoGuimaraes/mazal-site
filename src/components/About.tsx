"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiTarget, FiUsers, FiTrendingUp, FiAward } from "react-icons/fi";

const stats = [
  { icon: FiTarget, value: "500+", label: "Ativações Realizadas" },
  { icon: FiUsers, value: "150+", label: "Clientes Atendidos" },
  { icon: FiTrendingUp, value: "12+", label: "Anos de Experiência" },
  { icon: FiAward, value: "98%", label: "Satisfação dos Clientes" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 md:py-32 eye-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="text-sm font-semibold text-mazal-sky uppercase tracking-wider">
              Sobre nós
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Estratégia e execução que{" "}
              <span className="gradient-text">transformam marcas</span>
            </h2>
            <p className="mt-6 text-foreground/60 text-base md:text-lg leading-relaxed">
              A Mazal é referência em ativação de marca, combinando estratégia
              inteligente com execução impecável. Desde a concepção até a
              entrega final, cada projeto é pensado para gerar impacto real e
              conexões memoráveis entre marcas e seus públicos.
            </p>
            <p className="mt-4 text-foreground/60 text-base md:text-lg leading-relaxed">
              Nossa equipe multidisciplinar trabalha com foco em resultados
              mensuráveis, garantindo que cada ativação entregue não apenas
              visibilidade, mas engajamento e conversão.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Eventos Corporativos", "Trade Marketing", "Ativações Digitais", "Brindes Personalizados"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-sm font-medium text-mazal-blue dark:text-mazal-sky bg-mazal-blue/5 dark:bg-mazal-sky/10 rounded-full"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card p-6 rounded-2xl text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-mazal-blue to-mazal-sky flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-mazal-blue dark:text-mazal-sky">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-foreground/50">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
