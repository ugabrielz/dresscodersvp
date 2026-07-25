"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Countdown.module.css";

const weddingDate = new Date("2027-10-15T16:00:00");

type Time = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Countdown() {
  const [time, setTime] = useState<Time>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const difference = weddingDate.getTime() - new Date().getTime();

      if (difference <= 0) return;

      setTime({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className={styles.subtitle}>Contagem Regressiva</p>
          <div className={styles.line} />
          <h2 className={styles.title}>Estamos Contando os Dias</h2>
          <p className={styles.description}>
            Cada segundo nos aproxima do momento mais importante das nossas vidas.
            Será uma alegria dividir esse dia com você.
          </p>
        </motion.div>

        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <div className={styles.daysBlock}>
            <div className={styles.days}>{time.days}</div>
            <span className={styles.daysLabel}>DIAS</span>
          </div>

          <p className={styles.text}>
            O grande dia está cada vez mais perto. Mal podemos esperar para celebrar
            esse momento ao lado das pessoas que fazem parte da nossa história.
          </p>

          <div className={styles.timeGrid}>
            <TimeCard value={time.hours} label="Horas" />
            <TimeCard value={time.minutes} label="Minutos" />
            <TimeCard value={time.seconds} label="Segundos" />
          </div>

          <div className={styles.footer}>
            <div className={styles.footerLine} />
            <span className={styles.date}>15 • OUTUBRO • 2027</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type TimeCardProps = {
  value: number;
  label: string;
};

function TimeCard({ value, label }: TimeCardProps) {
  return (
    <motion.div
      className={styles.timeCard}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <span className={styles.timeValue}>
        {String(value).padStart(2, "0")}
      </span>

      <span className={styles.timeLabel}>
        {label}
      </span>
    </motion.div>
  );
}
