"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";


import styles from "./RSVP.module.css";

export default function RSVP() {
  const [sent, setSent] = useState(false);
  const [attendance, setAttendance] = useState<"yes" | "no">("yes");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className={styles.section} id="rsvp">
      <div className={styles.container}>
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -35 }}
              transition={{ duration: 0.55 }}
            >
              <header className={styles.header}>
                <span className={styles.subtitle}>RSVP</span>

                <div className={styles.line} />

                <h2 className={styles.title}>
                  Confirme sua Presença
                </h2>

                <p className={styles.description}>
                  Será uma alegria celebrar esse momento tão especial ao seu lado.
                  Sua confirmação nos ajuda a preparar cada detalhe com carinho.
                </p>
              </header>

              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >
                <div className={styles.field}>
                  <label>Nome Completo</label>

                  <input
                    type="text"
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label>Você comparecerá?</label>

                  <div className={styles.radioGroup}>
                    <label className={styles.radio}>
                      <input
  type="radio"
  name="attendance"
  checked={attendance === "yes"}
  onChange={() => setAttendance("yes")}
/>

                      <span />

                      Sim, estarei presente
                    </label>

                    <label className={styles.radio}>
                      <input
  type="radio"
  name="attendance"
  checked={attendance === "no"}
  onChange={() => setAttendance("no")}
/>
                      <span />

                      Infelizmente não irei comparecer
                    </label>
                  </div>
                </div>

                <AnimatePresence>
                  {attendance === "yes" && (
                    <motion.div
                      className={styles.extraFields}
                      initial={{
                        opacity: 0,
                        height: 0
                      }}
                      animate={{
                        opacity: 1,
                        height: "auto"
                      }}
                      exit={{
                        opacity: 0,
                        height: 0
                      }}
                      transition={{
                        duration: .4
                      }}
                    >
                      <div className={styles.field}>
                        <label>
                          Número de acompanhantes
                        </label>

                        <select>
                          <option>0</option>
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                        </select>
                      </div>

                      <div className={styles.field}>
                        <label>
                          Restrições alimentares
                        </label>

                        <textarea
                          rows={3}
                          placeholder="Opcional"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  className={styles.button}
                >
                  Confirmar Presença
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
  key="success"
  className={styles.success}
  initial={{
    opacity: 0,
    scale: .95
  }}
  animate={{
    opacity: 1,
    scale: 1
  }}
  exit={{
    opacity: 0
  }}
  transition={{
    duration: .6
  }}
>
  <motion.div
    className={styles.check}
    initial={{
      scale: .6,
      opacity: 0
    }}
    animate={{
      scale: 1,
      opacity: 1
    }}
    transition={{
      delay: .25
    }}
  >
    {attendance === "yes" ? "✓" : "♡"}
  </motion.div>

  <h2 className={styles.successTitle}>
    {attendance === "yes"
      ? "Presença Confirmada"
      : "Resposta Recebida"}
  </h2>

  <p className={styles.successText}>
    {attendance === "yes"
      ? "Muito obrigado pela confirmação. Será uma alegria celebrar esse dia tão especial ao seu lado."
      : "Agradecemos por nos avisar. Sentiremos sua falta, mas ficamos felizes por ter recebido sua resposta."}
  </p>

  <span className={styles.heart}>
    {attendance === "yes" ? "♡" : ""}
  </span>
</motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}