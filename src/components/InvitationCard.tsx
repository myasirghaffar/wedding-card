import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  MapPin,
  Navigation,
  Heart,
  Send,
  ChevronRight,
  ChevronLeft,
  Home,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { RSVPData, GuestWish } from "../types";
import { WEDDING, coupleNames, coupleFirstNames } from "../wedding";
import { CornerFlourish, DiamondDivider } from "./Ornaments";

interface InvitationCardProps {
  isEnvelopeOpened: boolean;
}

export default function InvitationCard({
  isEnvelopeOpened,
}: InvitationCardProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [newWishName, setNewWishName] = useState("");
  const [newWishMessage, setNewWishMessage] = useState("");
  const [wishSubmitted, setWishSubmitted] = useState(false);

  const [rsvpForm, setRsvpForm] = useState<RSVPData>({
    name: "",
    attending: true,
    guestsCount: 1,
    wishes: "",
    phone: "",
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = WEDDING.coupleImage;
  }, []);

  useEffect(() => {
    const savedWishes = localStorage.getItem("wedding_wishes_v3");
    if (savedWishes) {
      const parsed: GuestWish[] = JSON.parse(savedWishes).map(
        (wish: GuestWish) =>
          wish.name === "Ali Hameed"
            ? { ...wish, name: "Yasir Ghaffar" }
            : wish,
      );
      setWishes(parsed);
      localStorage.setItem("wedding_wishes_v3", JSON.stringify(parsed));
    } else {
      const defaultWishes: GuestWish[] = [
        {
          id: "1",
          name: "Yasir Ghaffar",
          message: `Congratulations ${coupleNames}! Wishing you a lifetime of love, joy, and companionship.`,
          timestamp: Date.now() - 36000000,
        },
        {
          id: "2",
          name: "Ajmal Jabbar",
          message:
            "A perfect couple! May Allah bless your new journey with abundance of happiness. Mubarak!",
          timestamp: Date.now() - 72000000,
        },
      ];
      setWishes(defaultWishes);
      localStorage.setItem("wedding_wishes_v3", JSON.stringify(defaultWishes));
    }
  }, []);

  const navigateToPage = (pageNum: number) => {
    setDirection(pageNum > currentPage ? 1 : -1);
    setCurrentPage(pageNum);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const difference = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (difference > minSwipeDistance && currentPage < 6) {
      navigateToPage(currentPage + 1);
    } else if (difference < -minSwipeDistance && currentPage > 0) {
      navigateToPage(currentPage - 1);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpForm.name.trim()) return;

    localStorage.setItem("wedding_rsvp", JSON.stringify(rsvpForm));
    setRsvpSubmitted(true);

    const attendanceText = rsvpForm.attending
      ? "Joyfully Accepts 🌸"
      : "Regretfully Declines 🥀";
    const guestText = rsvpForm.attending
      ? `*Number of Guests:* ${rsvpForm.guestsCount}`
      : "";
    const messageText = rsvpForm.wishes
      ? `*Message:* "${rsvpForm.wishes}"`
      : "";

    const whatsappText = encodeURIComponent(
      `✨ *WEDDING RSVP CONFIRMATION* ✨\n\n` +
        `Assalam-o-Alaikum! I have submitted my RSVP for ${coupleNames}'s Wedding.\n\n` +
        `*Guest Name:* ${rsvpForm.name}\n` +
        `*Status:* ${attendanceText}\n` +
        `${guestText}\n` +
        `${messageText}\n\n` +
        `Sending love and prayers for the lovely couple! ❤️`,
    );

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WEDDING.hostWhatsApp}&text=${whatsappText}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1500);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishName.trim() || !newWishMessage.trim()) return;

    const newWish: GuestWish = {
      id: Date.now().toString(),
      name: newWishName.trim(),
      message: newWishMessage.trim(),
      timestamp: Date.now(),
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem("wedding_wishes_v3", JSON.stringify(updatedWishes));

    const whatsappText = encodeURIComponent(
      `✨ *NEW WEDDING BLESSING & WISH* ✨\n\n` +
        `Assalam-o-Alaikum! I have left a blessing for ${coupleNames}'s wedding.\n\n` +
        `*From:* ${newWish.name}\n` +
        `*Message:* "${newWish.message}"\n\n` +
        `Sending prayers and love for the lovely couple! ❤️`,
    );
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${WEDDING.hostWhatsApp}&text=${whatsappText}`;

    setNewWishName("");
    setNewWishMessage("");
    setWishSubmitted(true);

    setTimeout(() => {
      setWishSubmitted(false);
    }, 4000);

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1500);
  };

  const getGoogleCalendarLink = () => {
    const text = `${coupleNames} Wedding`;
    const details = `You are cordially invited to the wedding reception of ${coupleNames} at ${WEDDING.venueFull}.`;
    const location = WEDDING.venueFull;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(text)}&dates=${WEDDING.calendarDates}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? "100%" : "-100%",
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    }),
  };

  const pageNames = [
    "Board",
    "Invitation",
    "Timeline",
    "Location",
    "Photos",
    "Guestbook",
    "RSVP",
  ];

  const ClassicCard = ({
    children,
    className = "",
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div
      className={`relative w-full max-w-[320px] bg-ivory paper-grain rounded-[22px] shadow-xl p-5 ornate-frame flex flex-col justify-between aspect-[3/4.6] ${className}`}
    >
      <CornerFlourish className="absolute top-3 left-3 w-10 h-10 text-gold/50 pointer-events-none" />
      <CornerFlourish className="absolute top-3 right-3 w-10 h-10 text-gold/50 scale-x-[-1] pointer-events-none" />
      <CornerFlourish className="absolute bottom-3 left-3 w-10 h-10 text-gold/50 scale-y-[-1] pointer-events-none" />
      <CornerFlourish className="absolute bottom-3 right-3 w-10 h-10 text-gold/50 rotate-180 pointer-events-none" />
      {children}
    </div>
  );

  const Hint = ({ children }: { children: React.ReactNode }) => (
    <div className="text-center pt-2">
      <p className="font-serif text-[10px] text-burgundy/45">{children}</p>
    </div>
  );

  return (
    <div
      id="invitation-app-frame"
      className="relative w-full h-full flex flex-col justify-between bg-gradient-to-b from-ivory via-cream to-champagne overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gold/10 blur-3xl pointer-events-none z-0" />

      <div className="w-full h-12 md:h-16 md:pt-3 bg-ivory/85 backdrop-blur-sm border-b border-gold/15 flex items-center justify-between px-4 z-40">
        {currentPage > 0 ? (
          <button
            id="nav-to-dashboard"
            onClick={() => navigateToPage(0)}
            className="flex items-center justify-center text-burgundy hover:opacity-75 transition-opacity py-2 min-h-[44px] min-w-[44px] -ml-2"
            title="Back to Board"
            aria-label="Back to Board"
          >
            <Home className="w-[18px] h-[18px]" />
          </button>
        ) : (
          <div className="w-[36px] min-h-[44px]" />
        )}
        <span className="font-serif italic text-xs text-burgundy/55">
          {pageNames[currentPage]}
        </span>
        <span className="font-display text-[9px] tracking-[0.16em] uppercase bg-burgundy/8 text-burgundy px-2.5 py-1 rounded-full">
          {currentPage + 1} / 7
        </span>
      </div>

      <div className="flex-1 relative w-full overflow-hidden flex items-center justify-center px-4 py-3">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          {currentPage === 0 && (
            <motion.div
              key="tabletop"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4 overflow-y-auto"
            >
              <div className="text-center mb-1">
                <span className="font-display tracking-[0.32em] text-[9px] uppercase text-burgundy">
                  Assalamu Alaikum
                </span>
                <p className="font-serif italic text-xs text-burgundy/65 mt-1">
                  We invite you to share our joy
                </p>
              </div>

              <div className="relative flex-1 w-full flex flex-col items-center justify-center gap-4 py-2">
                <motion.div
                  id="dash-main-card"
                  onClick={() => navigateToPage(1)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative w-full max-w-[290px] bg-ivory paper-grain p-4 rounded-xl shadow-lg ornate-frame cursor-pointer transition-all duration-300 gold-glow-hover flex flex-col justify-between aspect-[3/4.2]"
                >
                  <CornerFlourish className="absolute top-2 right-2 w-12 h-12 text-gold/45 pointer-events-none" />
                  <CornerFlourish className="absolute bottom-2 left-2 w-12 h-12 text-gold/45 rotate-180 pointer-events-none" />

                  <div className="text-center pt-3 z-10">
                    <span className="font-display tracking-[0.28em] text-[8px] uppercase text-burgundy/70">
                      The Wedding Of
                    </span>
                    <h2 className="font-script text-[34px] leading-none text-burgundy mt-3 mb-1">
                      {WEDDING.groomsName}
                    </h2>
                    <p className="font-serif text-sm italic text-gold-dark">
                      &
                    </p>
                    <h2 className="font-script text-[34px] leading-none text-burgundy mt-1 mb-2">
                      {WEDDING.bridesName}
                    </h2>
                  </div>

                  <div className="text-center pb-2 z-10">
                    <DiamondDivider className="text-gold mb-2" />
                    <span className="font-display text-[11px] uppercase tracking-[0.22em] font-medium text-burgundy">
                      {WEDDING.dateShort}
                    </span>
                    <p className="font-serif text-[10px] text-burgundy/65 mt-1 leading-relaxed">
                      {WEDDING.venueShort}
                    </p>
                    <span className="inline-block mt-3 font-serif italic text-[10px] text-burgundy border border-gold/40 px-3 py-1 rounded bg-gold/10">
                      View Invitation
                    </span>
                  </div>
                </motion.div>

                <div className="w-full max-w-[290px] grid grid-cols-2 gap-3.5">
                  <motion.div
                    id="dash-clover-btn"
                    onClick={() => navigateToPage(2)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="aspect-square bg-burgundy hover:bg-burgundy-deep text-ivory p-3.5 rounded-[28px] flex flex-col justify-between items-center text-center shadow-md cursor-pointer transition-colors border border-gold/25"
                  >
                    <div className="relative w-8 h-8 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-gold-light" />
                      <span className="absolute -bottom-1 -right-1 text-[9px] bg-gold text-burgundy-deep rounded-full w-4 h-4 flex items-center justify-center font-bold">
                        {WEDDING.dateDay}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-script text-2xl text-ivory leading-none">
                        Details
                      </h3>
                      <span className="font-display text-[8px] tracking-[0.2em] uppercase text-gold-light/80 block mt-1">
                        Timeline
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    id="dash-rsvp-envelope"
                    onClick={() => navigateToPage(6)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="aspect-square bg-cream border border-gold/30 p-3.5 rounded-[28px] flex flex-col justify-between items-center text-center shadow-md cursor-pointer hover:bg-ivory transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-burgundy/10 flex items-center justify-center">
                      <Send className="w-4 h-4 text-burgundy" />
                    </div>
                    <div>
                      <h3 className="font-serif italic text-base font-semibold text-burgundy leading-tight">
                        Kindly
                      </h3>
                      <span className="font-script text-2xl text-burgundy leading-none block -mt-1">
                        RSVP
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    id="dash-polaroid-photo"
                    onClick={() => navigateToPage(4)}
                    whileHover={{ scale: 1.03, rotate: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="col-span-2 bg-ivory p-2.5 pb-4 rounded-md shadow-md border border-gold/20 cursor-pointer rotate-1 transform transition-transform"
                  >
                    <div className="relative aspect-[4/3] bg-cream overflow-hidden rounded-sm mb-2 border border-gold/20">
                      <img
                        src={WEDDING.coupleImage}
                        alt={coupleNames}
                        className="w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="text-center font-script text-xl text-burgundy tracking-wide mt-1">
                      Our Love Story • View Photos
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="text-center pt-2">
                <p className="font-serif text-[10px] text-burgundy/50">
                  Swipe left or tap items to explore
                </p>
                <div className="flex justify-center gap-1.5 mt-2">
                  {pageNames.map((_, idx) => (
                    <span
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-burgundy" : "bg-gold/35"}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentPage === 1 && (
            <motion.div
              key="main_invitation"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex items-center justify-center">
                <ClassicCard>
                  <div className="text-center pt-3 z-10">
                    <span className="font-serif tracking-widest text-[11px] text-burgundy">
                      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </span>
                    <p className="font-display text-[7px] text-gold-dark mt-1.5 uppercase tracking-[0.18em]">
                      In the Name of Allah, the Most Merciful
                    </p>
                  </div>

                  <div className="text-center my-1 z-10">
                    <p className="font-serif text-[10px] text-burgundy/70 tracking-wide leading-relaxed px-2">
                      Together with our families, we cordially invite you to the
                      wedding ceremony of
                    </p>
                  </div>

                  <div className="text-center py-1 z-10">
                    <h2 className="font-script text-[40px] leading-[0.95] text-burgundy tracking-wide">
                      {WEDDING.groomsName}
                    </h2>
                    <p className="font-serif text-lg italic text-gold-dark my-1">
                      &
                    </p>
                    <h2 className="font-script text-[40px] leading-[0.95] text-burgundy tracking-wide">
                      {WEDDING.bridesName}
                    </h2>
                  </div>

                  <div className="text-center z-10">
                    <DiamondDivider className="text-gold mb-2" />
                    <p className="font-display text-[10px] tracking-[0.2em] uppercase text-burgundy font-medium mb-1">
                      {WEDDING.dateLong}
                    </p>
                    <p className="font-serif italic text-xs text-burgundy/80">
                      {WEDDING.mainEvent}
                    </p>
                    <p className="font-serif text-[10px] text-burgundy/70 mt-1">
                      At {WEDDING.time}
                    </p>
                  </div>

                  <div className="text-center pb-3 z-10">
                    <p className="font-display text-[8px] uppercase tracking-[0.28em] text-gold-dark mb-1">
                      Venue
                    </p>
                    <p className="font-serif text-[11px] font-medium text-burgundy leading-tight max-w-[220px] mx-auto">
                      {WEDDING.venueFull}
                    </p>
                    <p className="font-serif italic text-[10px] text-burgundy/65 mt-1.5">
                      Hosted by {WEDDING.host}
                    </p>
                  </div>
                </ClassicCard>
              </div>
              <Hint>Swipe left for timeline details</Hint>
            </motion.div>
          )}

          {currentPage === 2 && (
            <motion.div
              key="event_details"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex flex-col justify-center items-center">
                <ClassicCard>
                  <div className="text-center z-10">
                    <span className="font-display tracking-[0.22em] text-[9px] uppercase text-gold-dark">
                      Program Timeline
                    </span>
                    <h2 className="font-script text-3xl text-burgundy mt-1">
                      Wedding Events
                    </h2>
                    <DiamondDivider className="text-gold mt-2" />
                  </div>

                  <div className="flex-1 flex flex-col justify-center gap-4 py-3 px-1.5 z-10">
                    {WEDDING.events.map((item, idx) => {
                      const Icon =
                        item.icon === "sparkles"
                          ? Sparkles
                          : item.icon === "heart"
                            ? Heart
                            : Calendar;
                      return (
                        <div
                          key={item.id}
                          className="flex items-start gap-3.5 relative"
                        >
                          {idx < WEDDING.events.length - 1 && (
                            <div className="absolute top-6 left-3.5 bottom-[-20px] w-px bg-gold/30" />
                          )}
                          <div className="w-7 h-7 rounded-full bg-burgundy/8 border border-gold/35 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-3.5 h-3.5 text-burgundy" />
                          </div>
                          <div>
                            <h4 className="font-serif font-semibold text-sm text-burgundy leading-tight">
                              {item.title}
                            </h4>
                            <span className="font-sans text-[9px] font-semibold text-gold-dark bg-gold/15 rounded-full px-2 py-0.5 inline-block mt-1">
                              {item.day} • {item.dateNumeric} • {item.time}
                            </span>
                            <p className="font-serif text-[10px] text-ink/55 mt-1 leading-relaxed">
                              {item.note}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="text-center pt-2 z-10">
                    <a
                      id="add-to-calendar-link"
                      href={getGoogleCalendarLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] px-5 py-2.5 bg-burgundy text-ivory font-display text-[9px] uppercase tracking-[0.22em] rounded-full shadow-md hover:bg-burgundy-deep transition-all duration-300 transform active:scale-95 items-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-gold-light" />
                      <span>Add To Calendar</span>
                    </a>
                  </div>
                </ClassicCard>
              </div>
              <Hint>Swipe left for venue & directions</Hint>
            </motion.div>
          )}

          {currentPage === 3 && (
            <motion.div
              key="venue_info"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex flex-col justify-center items-center">
                <ClassicCard>
                  <div className="text-center z-10">
                    <span className="font-display tracking-[0.22em] text-[9px] uppercase text-gold-dark">
                      Wedding Venue
                    </span>
                    <h2 className="font-script text-3xl text-burgundy mt-1">
                      Location Map
                    </h2>
                    <DiamondDivider className="text-gold mt-2" />
                  </div>

                  <div className="flex-1 relative my-3 rounded-xl border border-gold/30 overflow-hidden bg-cream shadow-inner flex flex-col justify-between z-10">
                    <svg
                      viewBox="0 0 200 150"
                      className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                    >
                      <path
                        d="M0 40 H200 M60 0 V150 M140 0 V150"
                        stroke="#FFF"
                        strokeWidth="6"
                      />
                      <path
                        d="M0 40 H200 M60 0 V150 M140 0 V150"
                        stroke="#C4A35A"
                        strokeWidth="1"
                        strokeDasharray="3,3"
                      />
                      <path
                        d="M0 130 Q 80 120, 120 140 T 200 110"
                        stroke="#C47A86"
                        strokeWidth="10"
                        fill="none"
                        opacity="0.35"
                      />
                      <rect
                        x="15"
                        y="60"
                        width="30"
                        height="20"
                        rx="3"
                        fill="#FBF7F0"
                        stroke="#C4A35A"
                        strokeWidth="1"
                      />
                      <text
                        x="30"
                        y="72"
                        fontSize="6"
                        fontFamily="serif"
                        textAnchor="middle"
                        fill="#6B2C3E"
                      >
                        436/6-R
                      </text>
                      <rect
                        x="150"
                        y="70"
                        width="35"
                        height="25"
                        rx="3"
                        fill="#FBF7F0"
                        stroke="#C4A35A"
                        strokeWidth="1"
                      />
                      <text
                        x="167"
                        y="85"
                        fontSize="5"
                        fontFamily="serif"
                        textAnchor="middle"
                        fill="#6B2C3E"
                      >
                        129 Morr
                      </text>
                    </svg>

                    <div className="absolute top-[45%] left-[30%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                      <div className="relative">
                        <div className="absolute inset-[-6px] bg-gold/30 rounded-full animate-ping duration-2000" />
                        <div className="w-8 h-8 rounded-full bg-burgundy flex items-center justify-center border-2 border-ivory shadow-md z-10">
                          <MapPin className="w-4 h-4 text-gold-light" />
                        </div>
                      </div>
                      <span className="bg-burgundy text-ivory text-[7px] tracking-wide uppercase px-2 py-0.5 rounded shadow mt-1 font-semibold border border-gold/30 whitespace-nowrap">
                        {WEDDING.venue}
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2 right-2 bg-ivory/90 backdrop-blur-sm p-2 rounded-lg border border-gold/20 shadow-sm z-10 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-burgundy shrink-0" />
                      <p className="font-serif text-[8px] text-burgundy/80 leading-tight">
                        {WEDDING.venueArea}
                      </p>
                    </div>
                  </div>

                  <div className="text-center z-10">
                    <h4 className="font-serif font-bold text-xs text-burgundy">
                      {WEDDING.venue}
                    </h4>
                    <p className="font-serif text-[10px] text-ink/50 mt-1 max-w-[240px] mx-auto leading-relaxed">
                      Hosted by {WEDDING.host}. Chak No. 436/6-R, 129 Morr.
                    </p>
                  </div>

                  <div className="text-center pt-3 z-10">
                    <a
                      id="google-maps-nav-link"
                      href={WEDDING.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] px-6 py-3 bg-burgundy text-ivory font-display text-[10px] uppercase tracking-[0.22em] rounded-full shadow-md hover:bg-burgundy-deep transition-all duration-300 transform active:scale-95 items-center gap-2"
                    >
                      <Navigation className="w-4 h-4 text-gold-light" />
                      <span>Navigate via GPS</span>
                    </a>
                  </div>
                </ClassicCard>
              </div>
              <Hint>Swipe left for beautiful photos</Hint>
            </motion.div>
          )}

          {currentPage === 4 && (
            <motion.div
              key="photo_gallery"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex flex-col justify-center items-center">
                <ClassicCard>
                  <div className="text-center mb-1 z-10">
                    <span className="font-display tracking-[0.22em] text-[9px] uppercase text-gold-dark">
                      Celebration of Love
                    </span>
                    <h2 className="font-script text-3xl text-burgundy mt-1">
                      Our Happiness
                    </h2>
                    <DiamondDivider className="text-gold mt-2" />
                  </div>

                  <div className="flex-1 my-3 bg-ivory p-3 rounded-xl shadow-md border border-gold/20 flex flex-col z-10">
                    <div className="flex-1 relative overflow-hidden rounded-lg bg-cream border border-gold/15">
                      <img
                        src={WEDDING.coupleImage}
                        alt={`${coupleNames} Portrait`}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/40 via-transparent to-transparent pointer-events-none" />
                    </div>
                    <div className="text-center pt-2.5 pb-0.5">
                      <p className="font-script text-2xl text-burgundy leading-none">
                        {coupleFirstNames}
                      </p>
                      <p className="font-display text-[8px] tracking-[0.18em] uppercase text-gold-dark mt-1">
                        Bound in Eternal Love • {WEDDING.dateNumeric}
                      </p>
                    </div>
                  </div>

                  <div className="text-center bg-cream/80 rounded-lg p-2.5 border border-gold/15 z-10">
                    <p className="font-serif italic text-[10px] text-burgundy/80 leading-relaxed">
                      "And among His Signs is this, that He created for you
                      mates from among yourselves, that ye may dwell in
                      tranquillity with them, and He has put love and mercy
                      between your hearts..."
                    </p>
                    <span className="font-display text-[8px] text-gold-dark uppercase tracking-[0.16em] block mt-1.5">
                      — Surah Ar-Rum 30:21
                    </span>
                  </div>
                </ClassicCard>
              </div>
              <Hint>Swipe left to leave a blessing</Hint>
            </motion.div>
          )}

          {currentPage === 5 && (
            <motion.div
              key="blessings_wishes"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex flex-col justify-center items-center">
                <ClassicCard>
                  <div className="text-center mb-1 z-10">
                    <span className="font-display tracking-[0.22em] text-[9px] uppercase text-gold-dark">
                      Blessings Board
                    </span>
                    <h2 className="font-script text-3xl text-burgundy mt-1">
                      Guest Wishes
                    </h2>
                    <DiamondDivider className="text-gold mt-2" />
                  </div>

                  <div className="flex-1 my-3 overflow-y-auto pr-1 flex flex-col gap-2.5 max-h-[175px] z-10">
                    {wishes.map((wish) => (
                      <div
                        key={wish.id}
                        className="bg-ivory rounded-xl p-3 border border-gold/20 shadow-sm relative overflow-hidden shrink-0"
                      >
                        <div className="absolute top-0 right-0 w-1.5 h-full bg-gold" />
                        <h5 className="font-serif font-bold text-[11px] text-burgundy">
                          {wish.name}
                        </h5>
                        <p className="font-serif italic text-[10.5px] text-ink/65 mt-1 leading-normal break-words">
                          "{wish.message}"
                        </p>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleWishSubmit}
                    className="border-t border-gold/20 pt-2.5 z-10"
                  >
                    <p className="font-serif text-[9px] text-burgundy/55 uppercase tracking-wider mb-2 text-center">
                      Leave a Blessing for {coupleFirstNames}
                    </p>
                    <div className="flex flex-col gap-1.5">
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={newWishName}
                        onChange={(e) => setNewWishName(e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-gold/30 rounded-lg text-xs font-serif text-burgundy placeholder:text-ink/30 focus:outline-none focus:border-burgundy shrink-0 min-h-[36px]"
                        required
                      />
                      <textarea
                        placeholder="Your warm blessings & wishes..."
                        value={newWishMessage}
                        onChange={(e) => setNewWishMessage(e.target.value)}
                        rows={2}
                        className="w-full px-3 py-1.5 bg-white border border-gold/30 rounded-lg text-xs font-serif text-burgundy placeholder:text-ink/30 focus:outline-none focus:border-burgundy resize-none shrink-0"
                        required
                      />
                      <button
                        type="submit"
                        className="w-full min-h-[38px] bg-burgundy hover:bg-burgundy-deep text-ivory font-display text-[9px] uppercase tracking-[0.2em] rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-1"
                      >
                        <Send className="w-3 h-3 text-gold-light" />
                        <span>Submit Wish</span>
                      </button>
                    </div>
                    <AnimatePresence>
                      {wishSubmitted && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="text-center text-[9px] text-burgundy font-serif mt-1.5 font-semibold flex items-center justify-center gap-1"
                        >
                          <CheckCircle className="w-3 h-3 text-burgundy" />
                          <span>Thank you! Your blessing has been posted!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
                </ClassicCard>
              </div>
              <Hint>Swipe left to confirm RSVP</Hint>
            </motion.div>
          )}

          {currentPage === 6 && (
            <motion.div
              key="rsvp_form"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full flex flex-col justify-between py-5 px-4"
            >
              <div className="flex-1 flex flex-col justify-center items-center">
                <ClassicCard>
                  <div className="text-center mb-1 z-10">
                    <span className="font-display tracking-[0.22em] text-[9px] uppercase text-gold-dark">
                      Kindly RSVP
                    </span>
                    <h2 className="font-script text-3xl text-burgundy mt-1">
                      Guest Attendance
                    </h2>
                    <DiamondDivider className="text-gold mt-1.5" />
                  </div>

                  {rsvpSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-1 flex flex-col items-center justify-center text-center p-3 gap-3 z-10"
                    >
                      <div className="w-14 h-14 rounded-full bg-burgundy/10 flex items-center justify-center mb-1 border border-gold/30">
                        <CheckCircle className="w-8 h-8 text-burgundy animate-bounce" />
                      </div>
                      <h4 className="font-serif font-bold text-base text-burgundy">
                        RSVP Received!
                      </h4>
                      <p className="font-serif text-xs text-ink/60 leading-relaxed max-w-[220px]">
                        Thank you so much! Your response has been saved. We are
                        now redirecting you to WhatsApp to instantly inform the
                        host family!
                      </p>
                      <span className="font-display text-[9px] text-gold-dark tracking-[0.18em] uppercase animate-pulse mt-2">
                        Opening WhatsApp...
                      </span>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleRsvpSubmit}
                      className="flex-1 flex flex-col justify-between py-2 gap-2 z-10"
                    >
                      <div className="flex flex-col gap-2.5">
                        <div>
                          <label className="block font-display text-[9px] uppercase tracking-[0.18em] text-burgundy mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., Sobia Hameed"
                            value={rsvpForm.name}
                            onChange={(e) =>
                              setRsvpForm({ ...rsvpForm, name: e.target.value })
                            }
                            className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-gold/30 rounded-lg text-xs font-serif text-burgundy placeholder:text-ink/30 focus:outline-none focus:border-burgundy shadow-sm"
                            required
                          />
                        </div>

                        <div>
                          <label className="block font-display text-[9px] uppercase tracking-[0.18em] text-burgundy mb-1">
                            Will you attend?
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              id="rsvp-attending-btn"
                              type="button"
                              onClick={() =>
                                setRsvpForm({ ...rsvpForm, attending: true })
                              }
                              className={`py-2 min-h-[38px] rounded-lg border text-xs font-serif transition-all flex items-center justify-center gap-1.5 ${
                                rsvpForm.attending
                                  ? "bg-burgundy text-ivory border-burgundy font-semibold shadow-sm"
                                  : "bg-white text-burgundy border-gold/30 hover:bg-cream"
                              }`}
                            >
                              <Heart className="w-3.5 h-3.5 fill-current" />
                              <span>Joyfully Attend</span>
                            </button>
                            <button
                              id="rsvp-declining-btn"
                              type="button"
                              onClick={() =>
                                setRsvpForm({ ...rsvpForm, attending: false })
                              }
                              className={`py-2 min-h-[38px] rounded-lg border text-xs font-serif transition-all flex items-center justify-center gap-1.5 ${
                                !rsvpForm.attending
                                  ? "bg-stone-500 text-ivory border-stone-500 font-semibold shadow-sm"
                                  : "bg-white text-burgundy border-gold/30 hover:bg-cream"
                              }`}
                            >
                              <span>Decline</span>
                            </button>
                          </div>
                        </div>

                        {rsvpForm.attending && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <label className="block font-display text-[9px] uppercase tracking-[0.18em] text-burgundy mb-1">
                              Number of Guests
                            </label>
                            <select
                              value={rsvpForm.guestsCount}
                              onChange={(e) =>
                                setRsvpForm({
                                  ...rsvpForm,
                                  guestsCount: Number(e.target.value),
                                })
                              }
                              className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-gold/30 rounded-lg text-xs font-serif text-burgundy focus:outline-none focus:border-burgundy shadow-sm"
                            >
                              {[1, 2, 3, 4, 5, 6].map((num) => (
                                <option key={num} value={num}>
                                  {num} {num === 1 ? "Guest" : "Guests"}
                                </option>
                              ))}
                            </select>
                          </motion.div>
                        )}

                        <div>
                          <label className="block font-display text-[9px] uppercase tracking-[0.18em] text-burgundy mb-1">
                            Note to the Family (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g., Looking forward to it!"
                            value={rsvpForm.wishes || ""}
                            onChange={(e) =>
                              setRsvpForm({
                                ...rsvpForm,
                                wishes: e.target.value,
                              })
                            }
                            className="w-full min-h-[38px] px-3 py-1.5 bg-white border border-gold/30 rounded-lg text-xs font-serif text-burgundy placeholder:text-ink/30 focus:outline-none focus:border-burgundy shadow-sm"
                          />
                        </div>
                      </div>

                      <button
                        id="submit-rsvp-btn"
                        type="submit"
                        className="w-full min-h-[48px] mt-2 bg-burgundy hover:bg-burgundy-deep text-ivory font-display text-[10px] uppercase tracking-[0.18em] rounded-full shadow-md transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Send className="w-4 h-4 text-gold-light" />
                        <span>Confirm RSVP via WhatsApp</span>
                      </button>
                    </form>
                  )}
                </ClassicCard>
              </div>
              <Hint>Swipe right to return to start</Hint>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full h-14 md:h-16 md:pb-3 bg-ivory/85 backdrop-blur-sm border-t border-gold/15 flex items-center justify-between px-4 z-40">
        <button
          id="prev-page-btn"
          disabled={currentPage === 0}
          onClick={() => navigateToPage(currentPage - 1)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-burgundy hover:bg-burgundy/5 transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-1.5 items-center">
          {pageNames.map((_, idx) => (
            <button
              id={`nav-dot-${idx}`}
              key={idx}
              onClick={() => navigateToPage(idx)}
              className={`transition-all duration-300 rounded-full ${
                currentPage === idx
                  ? "w-6 h-1.5 bg-burgundy"
                  : "w-1.5 h-1.5 bg-gold/40 hover:bg-gold/75"
              }`}
              title={pageNames[idx]}
            />
          ))}
        </div>

        <button
          id="next-page-btn"
          disabled={currentPage === 6}
          onClick={() => navigateToPage(currentPage + 1)}
          className="w-10 h-10 rounded-full flex items-center justify-center text-burgundy hover:bg-burgundy/5 transition-colors disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
