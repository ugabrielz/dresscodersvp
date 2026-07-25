"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Wedding() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
  });

  return (
    <section
      ref={ref}
      className="
        bg-[var(--color-background)]
        min-h-screen
        flex
        items-center
        justify-center
        px-6 
        md:px-8
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
          filter: "blur(12px)",
        }}
        animate={
          inView
            ? {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }
            : {}
        }
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
       className="
  mx-auto
  flex
  w-full
  max-w-[760px]
  flex-col
  items-center
  text-center
"
      >
        <p
className="
  text-[.8rem]
  uppercase
  tracking-[.5em]
  text-[var(--color-accent)]
"
        >
          O casamento
        </p>
<div
  className="
    mt-[12px]
    h-px
    w-[90px]
    bg-[var(--color-accent)]
  "
/>
<h2
className="
  mt-[18px]
  font-serif
  text-[3.2rem]
  sm:text-[3.6rem]
  md:text-[4rem]
  font-medium
  leading-tight
  text-[var(--color-primary)]
"
>
  Esperamos você
  <br />
  para celebrar conosco.
</h2>

<p
  className="
    mt-[30px]
text-[1rem]
md:text-[1.15rem]
leading-[1.9]
    text-[var(--color-secondary)]
  "
>
  Um dia preparado com carinho para compartilhar nossa felicidade com as
  pessoas mais importantes das nossas vidas.
</p>

        <div className="mt-24 flex items-center gap-6">
          <div className="h-px w-28 bg-[var(--color-accent)]/35" />
          <div className="h-2 w-2 rotate-45 border border-[var(--color-accent)]" />
          <div className="h-px w-28 bg-[#D8D2C9]" />
        </div>

       <h3
  className="
    mt-24
    font-serif
    text-[130px]
    leading-none
    tracking-[-0.05em]
    text-[var(--color-primary)]
  "
>
  15
</h3>

<p
  className="
    mt-8
    text-sm
    uppercase
    tracking-[12px]
    text-[var(--color-accent)]
  "
>
  OUTUBRO • 2027
</p>

        <div className="mt-20 space-y-10">
          <p
            className="
              font-serif
              text-[46px]
              leading-none
              text-[var(--color-primary)]
            "
          >
            Sábado às 16:00
          </p>

          <p
            className="
              text-[28px]
              leading-[1.7]
              text-[var(--color-secondary)]
            "
          >
            Fazenda Boa Vista
            <br />
            São José do Rio Preto • SP
          </p>
        </div>

        <motion.a
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.98,
          }}
          href="#"
          className="
            mt-24
            rounded-full
            border
            border-[var(--color-accent)]
            px-12
            py-5
            text-sm
            uppercase
            tracking-[6px]
            transition-all
            duration-300
            hover:bg-[var(--color-primary)]
hover:border-[var(--color-primary)]
hover:text-[var(--color-white)]
          "
        >
          VER LOCALIZAÇÃO
        </motion.a>
      </motion.div>
    </section>
  );
}