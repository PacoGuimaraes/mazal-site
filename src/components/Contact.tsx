"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheck,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const contactInfo = [
  {
    icon: FiPhone,
    label: "Telefone",
    value: "(21) 98804-6024",
    href: "tel:+5521988046024",
  },
  {
    icon: FiMail,
    label: "E-mail",
    value: "contato@mazalagencia.com",
    href: "mailto:contato@mazalagencia.com",
  },
  {
    icon: FiMapPin,
    label: "Localização",
    value: "Rio de Janeiro, RJ",
    href: "#",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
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
            Contato
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Vamos criar algo{" "}
            <span className="gradient-text">incrível juntos</span>?
          </h2>
          <p className="mt-4 text-foreground/60 text-lg">
            Entre em contato para discutir seu próximo projeto de ativação.
            Respondemos em até 24 horas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4 p-4 glass-card rounded-xl hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-mazal-blue/10 dark:bg-mazal-sky/10 flex items-center justify-center group-hover:bg-mazal-blue group-hover:dark:bg-mazal-sky transition-colors duration-300">
                  <info.icon className="w-5 h-5 text-mazal-blue dark:text-mazal-sky group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-sm text-foreground/50">{info.label}</p>
                  <p className="font-medium text-foreground">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* WhatsApp CTA */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 }}
              href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os serviços da Mazal."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all duration-300 group shadow-lg shadow-green-500/25 hover:shadow-green-500/40"
            >
              <FaWhatsapp className="w-8 h-8" />
              <div>
                <p className="text-sm text-white/80">Atendimento rápido</p>
                <p className="font-bold text-lg">Fale pelo WhatsApp</p>
              </div>
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-mazal-dark rounded-2xl p-8 shadow-xl border border-mazal-blue/5 dark:border-mazal-sky/10"
            >
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-foreground/70 mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/70 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Sua empresa"
                    className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="block text-sm font-medium text-foreground/70 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="seu@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/70 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    placeholder="(11) 99999-9999"
                    className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-medium text-foreground/70 mb-2">
                  Serviço de interesse
                </label>
                <select className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300">
                  <option value="">Selecione um serviço</option>
                  <option value="eventos">Eventos</option>
                  <option value="trade">Trade Marketing</option>
                  <option value="digital">Digital</option>
                  <option value="brindes">Brindes</option>
                  <option value="outro">Outro</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground/70 mb-2">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Conte-nos sobre seu projeto..."
                  className="w-full px-4 py-3 rounded-xl bg-mazal-gray dark:bg-mazal-dark/50 border border-mazal-blue/10 dark:border-mazal-sky/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-mazal-sky focus:ring-1 focus:ring-mazal-sky transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className={`w-full py-3.5 rounded-full font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 ${
                  submitted
                    ? "bg-green-500"
                    : "bg-mazal-orange hover:bg-mazal-orange/90 hover:shadow-lg hover:shadow-mazal-orange/25"
                }`}
              >
                {submitted ? (
                  <>
                    <FiCheck className="w-5 h-5" />
                    Mensagem Enviada!
                  </>
                ) : (
                  <>
                    <FiSend className="w-5 h-5" />
                    Enviar Mensagem
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
