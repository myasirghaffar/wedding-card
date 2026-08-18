import React, { useEffect, useState } from "react";

interface Petal {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: string;
  type: "rose" | "white" | "leaf";
  rotation: string;
  blur: string;
}

export default function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate static list of random petals
    const petalTypes: ("rose" | "white" | "leaf")[] = ["rose", "white", "rose", "white", "leaf"];
    const generatedPetals: Petal[] = Array.from({ length: 24 }).map((_, idx) => {
      const sizeNum = Math.floor(Math.random() * 16) + 12; // 12px to 28px
      const blurNum = Math.random() > 0.8 ? "blur-[1px]" : "blur-0";
      return {
        id: idx,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 10}s`,
        duration: `${Math.random() * 12 + 10}s`, // 10s to 22s
        size: `${sizeNum}px`,
        type: petalTypes[Math.floor(Math.random() * petalTypes.length)],
        rotation: `${Math.random() * 360}deg`,
        blur: blurNum,
      };
    });
    setPetals(generatedPetals);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-25">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className={`absolute top-[-5%] animate-float-petal ${petal.blur}`}
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: petal.size,
          }}
        >
          {petal.type === "rose" && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full opacity-65 drop-shadow-sm"
              style={{ transform: `rotate(${petal.rotation})` }}
            >
              <path
                d="M12 2C16 2 20 5 19 11C18 17 14 22 12 22C10 22 6 17 5 11C4 5 8 2 12 2Z"
                fill="#C47A86"
              />
              <path
                d="M12 2C14 2 17 4.5 16 9C15 13.5 13 18 12 18"
                stroke="#F0BAB5"
                strokeWidth="0.5"
                strokeLinecap="round"
              />
            </svg>
          )}

          {petal.type === "white" && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full opacity-75 drop-shadow-sm"
              style={{ transform: `rotate(${petal.rotation})` }}
            >
              <path
                d="M12 3C14.5 5.5 16.5 8.5 15 12C13.5 15.5 10.5 18.5 12 21C9.5 18.5 7.5 15.5 9 12C10.5 8.5 13.5 5.5 12 3Z"
                fill="#FFFDF9"
              />
              <circle cx="12" cy="12" r="1.5" fill="#E9E3D6" />
            </svg>
          )}

          {petal.type === "leaf" && (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full opacity-50 drop-shadow-sm"
              style={{ transform: `rotate(${petal.rotation})` }}
            >
              <path
                d="M2 12C2 12 7 4 12 4C17 4 22 12 22 12C22 12 17 20 12 20C7 20 2 12 2 12Z"
                fill="#C4A35A"
              />
              <path
                d="M2 12H22"
                stroke="#8C6D2F"
                strokeWidth="0.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
