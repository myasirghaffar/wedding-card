import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Heart } from "lucide-react";
import { WEDDING } from "../wedding";
import { CornerFlourish, DiamondDivider } from "./Ornaments";

interface EnvelopeProps {
  onOpen: () => void;
  isOpened: boolean;
}

export default function Envelope({ onOpen, isOpened }: EnvelopeProps) {
  const [isTapped, setIsTapped] = useState(false);

  const handleOpen = () => {
    if (isTapped || isOpened) return;
    setIsTapped(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  return (
    <div
      id="envelope-screen"
      className="relative w-full h-full flex flex-col items-center justify-between py-10 px-5 paper-grain overflow-hidden select-none"
    >
      <CornerFlourish className="absolute top-5 left-4 w-14 h-14 text-gold/50 rotate-0" />
      <CornerFlourish className="absolute top-5 right-4 w-14 h-14 text-gold/50 scale-x-[-1]" />
      <CornerFlourish className="absolute bottom-5 left-4 w-14 h-14 text-gold/50 scale-y-[-1]" />
      <CornerFlourish className="absolute bottom-5 right-4 w-14 h-14 text-gold/50 rotate-180" />

      <motion.div
        id="envelope-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-30 pt-6 md:pt-12"
      >
        <p className="font-display tracking-[0.38em] text-[9px] uppercase text-burgundy/80 mb-3">
          You Are Invited
        </p>
        <h1 className="font-script text-[40px] leading-[1.05] text-burgundy tracking-wide">
          <span className="block">{WEDDING.groomsName}</span>
          <span className="font-serif text-xl italic text-gold-dark mx-1">&</span>
          <span className="block">{WEDDING.bridesName}</span>
        </h1>
        <DiamondDivider className="mt-4 text-gold" />
      </motion.div>

      <div className="relative flex-1 flex items-center justify-center z-20 my-4 w-full max-w-[360px]">
        <motion.div
          id="envelope-interactive-box"
          onClick={handleOpen}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`relative w-full aspect-[4/3] max-w-[340px] cursor-pointer group rounded-lg ${
            isOpened ? "pointer-events-none" : ""
          }`}
        >
          <div className="absolute inset-0 bg-burgundy-deep/20 blur-xl rounded-xl translate-y-3 pointer-events-none" />

          <div className="absolute inset-0 bg-[#8A4456] border border-gold/30 rounded-lg overflow-hidden shadow-2xl">
            <div className="absolute inset-2 bg-gradient-to-tr from-burgundy-deep to-burgundy rounded-md flex items-center justify-center">
              <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#E8D5A3_1px,transparent_1px)] [background-size:14px_14px]" />
              <div className="font-display text-gold-light/40 text-sm tracking-[0.35em]">
                {WEDDING.monogram}
              </div>
            </div>

            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 w-full h-full z-20 pointer-events-none"
            >
              <path d="M 0 0 L 195 150 L 0 300 Z" fill="#9B5568" stroke="#C4A35A" strokeWidth="1" opacity="0.95" />
              <path d="M 400 0 L 205 150 L 400 300 Z" fill="#9B5568" stroke="#C4A35A" strokeWidth="1" opacity="0.95" />
              <path d="M 0 300 L 200 145 L 400 300 Z" fill="#7A3A4C" stroke="#C4A35A" strokeWidth="1" opacity="0.98" />
            </svg>
          </div>

          <motion.div
            id="envelope-top-flap"
            className="absolute top-0 left-0 w-full h-1/2 z-35"
            style={{ transformOrigin: "top center", perspective: 1000 }}
            animate={
              isOpened
                ? { rotateX: 180, zIndex: 10 }
                : isTapped
                ? { rotateX: 100 }
                : { rotateX: 0 }
            }
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 400 150" className="w-full h-full drop-shadow-md">
              <path d="M 0 0 L 200 148 L 400 0 Z" fill="#8A4456" stroke="#C4A35A" strokeWidth="1" />
            </svg>
          </motion.div>

          <motion.div
            id="envelope-card-peek"
            className="absolute left-[6%] right-[6%] bottom-[10%] bg-ivory rounded-md border border-gold/30 card-shadow p-4 flex flex-col items-center justify-center z-15"
            style={{ height: "80%" }}
            animate={
              isOpened
                ? { y: -160, scale: 0.95, opacity: 0 }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
          >
            <div className="w-full h-full border border-gold/20 rounded flex flex-col items-center justify-center p-2 text-center">
              <span className="font-display text-[9px] tracking-[0.35em] uppercase text-burgundy/70">
                The Wedding Of
              </span>
              <span className="font-script text-3xl text-burgundy mt-1">
                {WEDDING.groomsFirstName} & {WEDDING.bridesFirstName}
              </span>
              <span className="font-serif tracking-[0.22em] text-[9px] uppercase text-gold-dark mt-1">
                {WEDDING.dateShort}, 2026
              </span>
            </div>
          </motion.div>

          <AnimatePresence>
            {!isOpened && (
              <motion.div
                id="envelope-wax-seal"
                className="absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer"
                exit={{ scale: 0, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-gold/40 rounded-full blur-md animate-ping duration-2000 pointer-events-none" />
                <div className="relative w-16 h-16 rounded-full gold-bg flex items-center justify-center shadow-lg border border-gold-dark/30">
                  <div className="absolute inset-1 border border-dashed border-gold-dark/40 rounded-full" />
                  <div className="w-11 h-11 rounded-full border-2 border-[#8C6D2F]/25 flex items-center justify-center bg-gradient-to-b from-[#E8D5A3] to-[#C4A35A] shadow-inner">
                    <span className="font-display font-semibold text-[11px] tracking-wide text-burgundy-deep drop-shadow-sm flex items-center gap-0.5">
                      {WEDDING.initials.groom}{" "}
                      <Heart className="w-2.5 h-2.5 fill-burgundy text-burgundy inline mx-0.5" />{" "}
                      {WEDDING.initials.bride}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <motion.div
        id="envelope-controls"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="text-center z-30 pb-6 md:pb-10"
      >
        <p className="font-serif text-burgundy/70 tracking-[0.18em] text-[10px] uppercase mb-4">
          Press the seal to open
        </p>

        <button
          id="tap-to-open-btn"
          onClick={handleOpen}
          disabled={isOpened}
          className="relative min-h-[48px] px-8 py-3 bg-burgundy text-ivory font-display text-[10px] uppercase tracking-[0.28em] rounded-full shadow-lg border border-gold/30 hover:bg-burgundy-deep transition-all duration-300 transform hover:scale-105 active:scale-95 animate-glow flex items-center justify-center gap-2 mx-auto"
        >
          <Mail className="w-4 h-4 text-gold-light" />
          <span>Open Invitation</span>
        </button>
      </motion.div>
    </div>
  );
}
