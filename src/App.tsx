import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Envelope from "./components/Envelope";
import InvitationCard from "./components/InvitationCard";
import Petals from "./components/Petals";
import { WEDDING, coupleNames } from "./wedding";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = WEDDING.coupleImage;
  }, []);

  return (
    <div
      id="app-root-container"
      className="relative w-full min-h-dvh overflow-x-hidden bg-ivory md:bg-[#1A0C11] flex items-center justify-center font-sans antialiased text-ink p-0 md:p-8"
    >
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(107,44,62,0.45)_0%,_rgba(26,12,17,0.95)_70%)]" />
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#C4A35A_0.8px,transparent_0.8px)] [background-size:18px_18px]" />
      </div>

      <div className="absolute inset-0 pointer-events-none hidden md:flex items-start justify-between p-8 text-gold/50">
        <div className="font-display text-[10px] uppercase tracking-[0.42em]">
          {coupleNames} • {WEDDING.dateNumeric}
        </div>
        <div className="font-display text-[10px] uppercase tracking-[0.42em]">
          {WEDDING.venueShort}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center w-full h-dvh md:h-auto md:w-auto md:gap-3">
        <div className="hidden md:flex flex-col items-end gap-[18px] pt-[118px] shrink-0">
          <div className="w-[4px] h-[34px] rounded-l-md bg-gradient-to-b from-[#4a4a4e] to-[#1c1c1e] shadow-sm" />
          <div className="w-[4px] h-[56px] rounded-l-md bg-gradient-to-b from-[#4a4a4e] to-[#1c1c1e] shadow-sm" />
          <div className="w-[4px] h-[56px] rounded-l-md bg-gradient-to-b from-[#4a4a4e] to-[#1c1c1e] shadow-sm" />
        </div>

        <div className="relative w-full h-full md:w-[402px] md:h-[min(874px,calc(100dvh-4rem))] md:shrink-0 bg-ivory md:bg-[#1c1c1e] md:rounded-[58px] md:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)] md:border-[12px] md:border-[#2c2c2e] overflow-hidden flex flex-col">
          <div className="hidden md:block absolute inset-0 rounded-[46px] pointer-events-none shadow-[inset_0_0_0_1.5px_rgba(255,255,255,0.12)] z-50" />

          <div className="hidden md:flex absolute top-3 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-full z-50 items-center justify-between px-3 pointer-events-none shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
            <div className="flex items-center gap-1.5">
              <div className="w-[18px] h-[6px] rounded-full bg-[#111] ring-1 ring-white/5" />
            </div>
            <div className="relative w-[11px] h-[11px] rounded-full bg-[#0b1220] ring-1 ring-[#1a2740]">
              <div className="absolute inset-[3px] rounded-full bg-[#14243d]" />
              <div className="absolute inset-[5px] rounded-full bg-[#3d6ea8]/70" />
            </div>
          </div>

          <AnimatePresence>
            {isOpened && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 pointer-events-none z-20"
              >
                <Petals />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex-1 w-full relative h-full min-h-0 bg-ivory md:rounded-[46px] overflow-hidden">
            <AnimatePresence mode="wait">
              {!isOpened ? (
                <motion.div
                  key="envelope-stage"
                  initial={{ opacity: 1 }}
                  exit={{
                    y: -100,
                    opacity: 0,
                    transition: { duration: 0.8, ease: "easeInOut" },
                  }}
                  className="absolute inset-0 w-full h-full z-30"
                >
                  <Envelope onOpen={() => setIsOpened(true)} isOpened={isOpened} />
                </motion.div>
              ) : (
                <motion.div
                  key="card-stage"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                  className="absolute inset-0 w-full h-full z-20"
                >
                  <InvitationCard isEnvelopeOpened={isOpened} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden md:block absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-black/80 z-50 pointer-events-none" />
        </div>

        <div className="hidden md:block pt-[188px] shrink-0">
          <div className="w-[4px] h-[82px] rounded-r-md bg-gradient-to-b from-[#4a4a4e] to-[#1c1c1e] shadow-sm" />
        </div>
      </div>
    </div>
  );
}
