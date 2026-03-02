"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiCalendar,
  FiShoppingBag,
  FiMonitor,
  FiGift,
  FiArrowRight,
} from "react-icons/fi";
import Link from "next/link";

const services = [
  {
    icon: FiCalendar,
    title: "Eventos",
    description:
      "Produção completa de eventos corporativos, lançamentos, feiras e convenções. Do planejamento à execução.",
    features: ["Eventos Corporativos", "Lançamentos", "Feiras & Convenções"],
  },
  {
    icon: FiShoppingBag,
    title: "Trade Marketing",
    description:
      "Estratégias de ponto de venda, ativações em PDV, promotores treinados e materiais que convertem.",
    features: ["Ativações PDV", "Equipes Promocionais", "Materiais POS"],
  },
  {
    icon: FiMonitor,
    title: "Digital",
    description:
      "Campanhas digitais integradas, experiências interativas e conteúdo que engaja e converte.",
    features: ["Campanhas Online", "Experiências Interativas", "Social Media"],
  },
  {
    icon: FiGift,
    title: "Brindes",
    description:
      "Brindes personalizados que reforçam a identidade visual e geram lembrança de marca duradoura.",
    features: ["Kits Personalizados", "Brindes Premium", "Packaging Criativo"],
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-mazal-gray dark:bg-mazal-dark/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-mazal-orange uppercase tracking-wider">
            Nossos Serviços
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Soluções completas em{" "}
            <span className="gradient-text">ativação de marca</span>
          </h2>
          <p className="mt-4 text-foreground/60 text-lg">
            Do conceito à execução, oferecemos tudo o que sua marca precisa
            para se destacar e gerar resultados reais.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="group relative bg-white/80 dark:bg-mazal-dark/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-mazal-sky/30 hover:border-mazal-sky/50 overflow-hidden shadow-lg"
            >
              {/* Gradient hover bg */}
              <div className="absolute inset-0 bg-gradient-to-br from-mazal-blue/80 via-mazal-sky/70 to-mazal-blue/90 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-2xl" />
              
              {/* Subtle pattern overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-50 rounded-2xl" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-mazal-sky/20 to-mazal-blue/20 backdrop-blur-sm group-hover:from-white/30 group-hover:to-white/20 flex items-center justify-center mb-6 transition-all duration-500 border border-mazal-sky/20 group-hover:border-white/30 shadow-md">
                  <service.icon className="w-8 h-8 text-mazal-blue dark:text-mazal-sky group-hover:text-white transition-colors duration-500 drop-shadow-sm" />
                </div>

                <h3 className="text-xl font-bold text-foreground group-hover:text-white transition-colors duration-500 mb-3">
                  {service.title}
                </h3>

                <p className="text-foreground/60 group-hover:text-white/80 transition-colors duration-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-foreground/50 group-hover:text-white/70 transition-colors duration-500"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-mazal-orange group-hover:bg-mazal-orange" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-mazal-blue dark:text-mazal-sky group-hover:text-white transition-colors duration-500"
                >
                  Saiba mais
                  <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
