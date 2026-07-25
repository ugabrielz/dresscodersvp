"use client";

import { motion } from "framer-motion";
import styles from "./Footer.module.css";

export default function Footer() {
  const scrollToRSVP = () => {
    const section = document.getElementById("rsvp");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className={styles.footer}>

      <div className={styles.container}>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >

          <div className={styles.line}></div>

          <span className={styles.subtitle}>
            O grande dia está chegando
          </span>

          <h2 className={styles.names}>
            João <span>&</span> Maria
          </h2>

          <p className={styles.quote}>
            "O amor não consiste em olhar um para o outro,
            mas sim em olhar juntos na mesma direção."
          </p>

          <div className={styles.date}>
            15 • Outubro • 2027
          </div>

          <p className={styles.message}>
            Esperamos por você para celebrar um dos dias
            mais especiais de nossas vidas.
          </p>

          <button
            className={styles.button}
            onClick={scrollToRSVP}
          >
            Confirmar Presença
          </button>

        </motion.div>

      </div>

      <div className={styles.bottom}>

        <span>
          © 2026 Desenvolvido por
          <strong> Code Next</strong>
        </span>

      </div>

    </footer>
  );
}