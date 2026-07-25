"use client";

import { useEffect, useState } from "react";
import Logo from "../Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);
  }, []);

  return (
    <header
      className={`
      fixed
      top-0
      left-0
      z-50
      w-full

      transition-all
      duration-500

      ${
        scrolled
          ? "bg-white/75 backdrop-blur-xl shadow-sm py-5"
          : "bg-transparent py-8"
      }
      `}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-14">

        <a
          className={`
          transition

          ${
            scrolled
              ? "text-black"
              : "text-white"
          }
          `}
        >
          História
        </a>

        <a
          className={`
          transition

          ${
            scrolled
              ? "text-black"
              : "text-white"
          }
          `}
        >
          Local
        </a>

        <Logo light={!scrolled} />

        <a
          className={`
          transition

          ${
            scrolled
              ? "text-black"
              : "text-white"
          }
          `}
        >
          Presentes
        </a>

        <a
          className={`
          transition

          ${
            scrolled
              ? "text-black"
              : "text-white"
          }
          `}
        >
          RSVP
        </a>

      </div>
    </header>
  );
}