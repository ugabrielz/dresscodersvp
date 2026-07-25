"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Logo from "@/components/ui/Logo";
export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      {/* Imagem */}

      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.5,
          ease: "easeOut",
        }}
      >
        <Image
          src="/images/hero.jpg"
          alt="Hero"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/60" />

      {/* Conteúdo */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.2,
          delay: .4,
        }}
className="
relative
z-20
flex
h-full
flex-col
items-center
justify-center
px-8
text-center
"
      >

        <Logo light />

        <p className="
mt-16
text-xs
uppercase
tracking-[8px]
text-[var(--color-accent)]
">

          Save the Date

        </p>

<h1
  className="
    mt-10
    text-7xl
    font-light
    text-white
    drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]
    md:text-9xl
  "
>
  João
</h1>

        <span className="
my-5
text-3xl
text-[var(--color-accent)]
">

          &

        </span>

<h1
  className="
    text-7xl
    font-light
    text-white
    drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]
    md:text-9xl
  "
>
  Maria
</h1>

        <div className="mt-14 h-px w-32 bg-[var(--color-accent)]/60" />

        <p className="
mt-8
text-sm
uppercase
tracking-[5px]
text-[var(--color-accent)]
">

          15 Outubro 2027

        </p>

      </motion.div>

      {/* Scroll */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 2,
          duration: 1,
        }}
        className="
        absolute
        bottom-10
        left-1/2
        -translate-x-1/2
        text-white
        "
      >

        <div className="flex flex-col items-center animate-bounce">

          <span className="mb-3 text-[10px] uppercase tracking-[5px]">

            Scroll

          </span>

          <div className="h-14 w-px bg-white" />

        </div>

      </motion.div>

    </section>
  );
}