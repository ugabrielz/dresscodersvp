"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";

import styles from "./Gallery.module.css";

const images = [
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1800&q=80&auto=format&fit=crop",
];

export default function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <section className={styles.gallery}>

        <div className={styles.container}>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className={styles.header}
          >

            <p className={styles.subtitle}>
              Galeria
            </p>

            <div className={styles.line} />

            <h2 className={styles.title}>
              Memórias
            </h2>

            <p className={styles.description}>
              Cada fotografia guarda um instante especial da nossa história.
            </p>

          </motion.div>

          <div className={styles.grid}>

            {images.map((image, i) => (

              <motion.button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: .6,
                  delay: i * .08,
                }}
                className={styles.card}
              >

                <div className={styles.imageWrapper}>

                  <Image
                    src={image}
                    alt=""
                    fill
                    className={styles.image}
                  />

                  <div className={styles.overlay} />

                  <div className={styles.icon}>
                    🔍
                  </div>

                </div>

              </motion.button>

            ))}

          </div>

        </div>

      </section>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={images.map((src) => ({ src }))}
      />
    </>
  );
}