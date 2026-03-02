"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FiInstagram,
  FiLinkedin,
  FiFacebook,
  FiYoutube,
  FiArrowUp,
} from "react-icons/fi";

const footerLinks = [
  {
    title: "Empresa",
    links: [
      { name: "Sobre", href: "#about" },
      { name: "Serviços", href: "#services" },
      { name: "Portfólio", href: "#portfolio" },
      { name: "Contato", href: "#contact" },
    ],
  },
  {
    title: "Serviços",
    links: [
      { name: "Eventos", href: "#services" },
      { name: "Trade Marketing", href: "#services" },
      { name: "Digital", href: "#services" },
      { name: "Brindes", href: "#services" },
    ],
  },
];

const socialLinks = [
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiLinkedin, href: "#", label: "LinkedIn" },
  { icon: FiFacebook, href: "#", label: "Facebook" },
  { icon: FiYoutube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-mazal-blue dark:bg-mazal-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="#home" className="flex items-center gap-2 mb-4 group">
              <div className="w-32 h-32 flex items-center justify-center">
                <Image
                  src="/logo-mazal.png"
                  alt="Mazal Logo"
                  width={500}
                  height={500}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Transformamos marcas em experiências inesquecíveis. Somos
              especialistas em ativação de marca, eventos e trade marketing
              com foco em resultados.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-mazal-sky flex items-center justify-center transition-all duration-300 group"
                >
                  <social.icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-mazal-sky transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Mazal. Todos os direitos reservados.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-mazal-sky flex items-center justify-center transition-all duration-300"
            aria-label="Voltar ao topo"
          >
            <FiArrowUp className="w-4 h-4 text-white/60 hover:text-white" />
          </button>
        </div>
      </div>
    </footer>
  );
}
