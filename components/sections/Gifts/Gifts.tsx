"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gift,
  Wine,
  Plane,
  Coffee,
  Home,
  Heart,
  X,
} from "lucide-react";

import styles from "./Gifts.module.css";

const gifts = [
  {
    icon: Wine,
    title: "Nosso primeiro jantar",
    value: "R$ 180",
  },
  {
    icon: Plane,
    title: "Passeio na Lua de Mel",
    value: "R$ 250",
  },
  {
    icon: Coffee,
    title: "Café da manhã a dois",
    value: "R$ 120",
  },
  {
    icon: Home,
    title: "Um cantinho da nossa casa",
    value: "R$ 350",
  },
  {
    icon: Heart,
    title: "Contribua com qualquer valor",
    value: "Livre",
  },
];

export default function Gifts() {
  const [open, setOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <>
      <section className={styles.section} id="presentes">
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className={styles.line}></div>

            <span className={styles.subtitle}>
              Um gesto de carinho
            </span>

            <h2 className={styles.title}>
              Lista de Presentes
            </h2>

            <p className={styles.description}>
              Seu carinho já é o maior presente que poderíamos receber.
              Caso deseje nos presentear, preparamos algumas sugestões
              com muito carinho.
            </p>

            <button
              className={styles.button}
              onClick={() => setOpen(true)}
            >
              <Gift size={18} />
              Ver Lista
            </button>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.close}
                onClick={() => setOpen(false)}
              >
                <X size={20} />
              </button>

              <span className={styles.modalSubtitle}>
                Presentes
              </span>

              <h3 className={styles.modalTitle}>
                Nossa Lista
              </h3>

              <div className={styles.giftList}>
                {gifts.map((gift, index) => {
                  const Icon = gift.icon;

                  return (
                    <motion.div
                      key={gift.title}
                      className={styles.giftItem}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: index * 0.08,
                      }}
                    >
                      <div className={styles.giftInfo}>
                        <Icon size={20} strokeWidth={1.8} />

                        <div>
                          <h4>{gift.title}</h4>
                          <span>{gift.value}</span>
                        </div>
                      </div>

                      <button
                        className={styles.presentButton}
                        onClick={() => setDemoOpen(true)}
                      >
                        Presentear
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {demoOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoOpen(false)}
          >
            <motion.div
              className={styles.demoModal}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Heart
                className={styles.demoHeart}
                size={34}
                strokeWidth={1.5}
              />

              <h3>Em um projeto real</h3>

              <p>
                Este botão pode direcionar o convidado para uma lista
                oficial (Amazon, Magazine Luiza, iCasei), Mercado Pago,
                Pix ou qualquer sistema personalizado de presentes.
              </p>

              <button
                className={styles.button}
                onClick={() => setDemoOpen(false)}
              >
                Fechar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}