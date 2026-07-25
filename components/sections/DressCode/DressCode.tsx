"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import styles from "./DressCode.module.css";

export default function DressCode() {
  return (
    <section className={styles.section}>

      <div className={styles.container}>

        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >
          <p className={styles.subtitle}>Dress Code</p>

          <div className={styles.line}></div>

          <h2 className={styles.title}>
            Elegância em Cada Detalhe
          </h2>

          <p className={styles.description}>
            Queremos que todos celebrem este momento
            conosco com conforto e sofisticação.
          </p>

        </motion.div>

        <div className={styles.grid}>

          <motion.article
            className={styles.card}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className={styles.imageWrapper}>

 <Image
  src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&q=80"
  alt="Vestido elegante"
  fill
  className={styles.image}
/>

            </div>

            <h3>Para Elas</h3>

            <p>
              Vestidos longos ou midi,
              tecidos leves e tons neutros.
            </p>

          </motion.article>

          <motion.article
            className={styles.card}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <div className={styles.imageWrapper}>

              <Image
  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&q=80"
  alt="Look masculino"
  fill
  className={styles.image}
/>

            </div>

            <h3>Para Eles</h3>

            <p>
              Terno, blazer ou camisa social
              em tons neutros.
            </p>

          </motion.article>

        </div>

        <div className={styles.palette}>

          <span>Bege</span>
          <span>Nude</span>
          <span>Fendi</span>
          <span>Verde Oliva</span>
          <span>Azul-marinho</span>

        </div>

        <p className={styles.note}>
          Evite roupas brancas, off-white ou marfim,
          reservadas exclusivamente para a noiva.
        </p>

        <button className={styles.button}>
          Ver Inspirações
        </button>

      </div>

    </section>
  );
}