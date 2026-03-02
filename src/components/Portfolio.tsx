"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const carouselImages = [
  { src: "/carrosel1.png", alt: "Case de sucesso 1" },
  { src: "/carrosel3.png", alt: "Case de sucesso 2" },
  { src: "/trident_semfundo.png", alt: "Case Trident" },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Duplicamos as imagens para criar um loop contínuo sem salto
  const duplicatedImages = [...carouselImages, ...carouselImages];

  return (
    <section id="portfolio" className="py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-sm font-semibold text-mazal-orange uppercase tracking-wider">
            Portfólio
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Cases de{" "}
            <span className="gradient-text">sucesso</span>
          </h2>
          <p className="mt-4 text-foreground/60 text-lg">
            
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-full"
        >
          <div className="flex w-max animate-carousel">
            {duplicatedImages.map((img, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-2 md:px-4"
              >
                <div className="relative w-[280px] h-[210px] md:w-[500px] md:h-[375px]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 280px, 500px"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes carousel {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-carousel {
          animation: carousel 24s linear infinite;
        }
        @media (max-width: 767px) {
          .animate-carousel {
            animation-duration: 16s;
          }
        }
      `}</style>
    </section>
  );
}
