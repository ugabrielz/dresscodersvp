"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

type Props = {
  year: string;
  title: string;
  text: string;
};

export default function Chapter({
  year,
  title,
  text,
}: Props) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.35,
  });

  return (
    <section
      ref={ref}
      className="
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
          {year}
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
          {title}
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
          {text}
        </p>
      </motion.div>
    </section>
  );
}