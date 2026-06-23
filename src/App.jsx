import React, { useState, useEffect, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowUpRight,
  Menu,
  X,
  Star,
  MapPin,
  Hash,
  Users,
  Camera,
  Palette,
  Smartphone,
  PenTool,
  Eye,
  CheckCircle,
  Mail,
  MessageCircle
} from 'lucide-react';

// --- Placeholder Images ---
import profileImg from "./assets/mine.png";
import ownerImg from "./assets/iphone.jpeg";
import cafeImg from "./assets/cafe.jpeg";

import Ai_motivational_image from "./assets/Ai-Motivational-Image.png";
import Cyber_Themed_Img from "./assets/Cyber-Themed.png";
import panchayat_Cafe from "./assets/Glasses Image.jpg";
import hand_InHand from "./assets/Hand-inhand.jpg";
import Jacket from "./assets/InJacket-urano-junction.jpg";
import Insta_Profile from "./assets/Insta-profile-pic.jpg";
import Iphone_Mirror_Selfie from "./assets/iphone-Mirror-selfie.jpg";
import Jordan_Shoes from "./assets/Jordan.jpg";
import Mithila_Cafe from "./assets/Mithila-Cafe.jpg";
import Mom_With_Sister from "./assets/Mom with-Sister.png";
import Mom_Dad from "./assets/Mom_Dad.jpg";
import money_Mandap from "./assets/Money-mandap.webp";
import PuranoJunction from "./assets/Purano-Junction-stand-pic.webp";

const motive = "https://i.pinimg.com/736x/14/bc/a2/14bca2a3f0df4c67a1000ce59d2c9d48.jpg";
const rcb = "https://media.telanganatoday.com/wp-content/uploads/2025/06/Virat.jpg";
const iphone_selfie = Iphone_Mirror_Selfie;
const Insta_Profile_Pic = Insta_Profile;

const IMG_PORTRAIT = profileImg;
const IMG_PORTRAIT_2 = cafeImg;
const IMG_UI_1 = "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=1000";
const IMG_UI_2 = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000";
const IMG_UI_3 = "https://i.pinimg.com/736x/02/d0/61/02d061d2f8f9feb6df8ea43d33779299.jpg";
const IMG_UI_4 = "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1000";

const IMG_AVATAR_1 = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100";
const IMG_AVATAR_2 = "https://i.pinimg.com/736x/45/ee/76/45ee76b35bf712503c138e7f66516eb0.jpg";
const IMG_AVATAR_3 = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100";

// =========================================================
//  👇👇 CHANGE YOUR SOCIAL LINKS HERE 👇👇
// =========================================================
const CONTACT_INFO = {
  whatsapp: "https://wa.me/9779815819304", 
  email: "mailto:prashantsahopp901@gmail.com", 
  facebook: "https://www.facebook.com/share/1DE5U6ePGf/",
  instagram: "https://www.instagram.com/_razz_shah_/",
  twitter: "https://x.com/Razz_Shah_2",
  youtube: "https://www.youtube.com/@Razz-Playz_yt2",
  github: "https://github.com/razzshah2",
  linkedin: "https://www.linkedin.com/in/razz-shah-053969395/"
};

// =========================================================
//  Custom SVG Icons (Bypassing lucide-react brand errors)
// =========================================================
const IconFacebook = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const IconInstagram = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const IconTwitter = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);
const IconYoutube = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);
const IconGithub = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);
const IconLinkedin = ({ size = 24, strokeWidth = 2, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

// --- Custom Styles for Fonts, Gradients & Animation primitives ---
const themeStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap');

  :root {
    --bg-color: #FAFAF7;
    --neon-green: #D8FF00;
    --dark-text: #111111;
  }

  html { scroll-behavior: smooth; }

  /* Hide default cursor on desktop to replace with custom framer motion cursor */
  @media (hover: hover) and (pointer: fine) {
    body, a, button { cursor: none !important; }
  }

  body {
    background-color: var(--bg-color);
    color: var(--dark-text);
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }

  .font-serif { font-family: 'Cormorant Garamond', serif; }

  .hero-glow {
    background: radial-gradient(circle at 50% 50%, rgba(216, 255, 0, 0.4) 0%, rgba(250, 250, 247, 0) 60%);
  }
  .cta-glow {
    background: radial-gradient(ellipse at center top, rgba(216, 255, 0, 0.6) 0%, rgba(250, 250, 247, 0) 70%);
  }
  .glass-card {
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.8);
  }
  .text-outline {
    -webkit-text-fill-color: transparent;
    -webkit-text-stroke: 1px rgba(17, 17, 17, 0.2);
  }

  /* GPU hint for animated layers */
  .will-anim { will-change: transform, opacity, filter, clip-path; transform: translateZ(0); }

  /* Animated glow pulse */
  @keyframes glow-pulse {
    0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(1); }
    50%      { opacity: 1;    transform: translate(-50%, -50%) scale(1.15); }
  }
  .animate-glow-pulse { animation: glow-pulse 6s ease-in-out infinite; }

  /* Marquee scroll LEFT TO RIGHT */
  @keyframes scrollLeftToRight {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0%); }
  }
  /* Duplicating array 4 times means translating from -50% to 0% smoothly moves it right infinitely */
  .marquee-track { 
    animation: scrollLeftToRight 30s linear infinite; 
    width: max-content; 
    display: flex;
  }
  .marquee-track:hover { animation-play-state: paused; }

  /* Typewriter Blinking Cursor */
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
  .cursor-blink {
    animation: blink 1s step-end infinite;
    color: var(--dark-text);
  }

  /* Shimmer for "available" dot */
  @keyframes ring-pulse {
    0% { box-shadow: 0 0 0 0 rgba(162, 193, 0, 0.55); }
    100% { box-shadow: 0 0 0 14px rgba(162, 193, 0, 0); }
  }
  .ring-pulse { animation: ring-pulse 1.8s ease-out infinite; }

  /* Global Noise Overlay Effect */
  .bg-noise {
    position: fixed;
    top: 0; left: 0; width: 100vw; height: 100vh;
    pointer-events: none;
    z-index: 9999;
    opacity: 0.035;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }

  /* Reduced motion override */
  @media (prefers-reduced-motion: reduce) {
    .marquee-track, .animate-glow-pulse, .ring-pulse { animation: none !important; }
    * { transition-duration: 0.001ms !important; animation-duration: 0.001ms !important; }
  }
`;

/* =========================================================
   Typewriter Component
   ========================================================= */
const TypewriterText = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [blink, setBlink] = useState(true);
  const [reverse, setReverse] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    if (index === words.length) setIndex(0); // loop back to first word
    if (index >= words.length) return;

    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500); // Wait before deleting
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length); // Move to next word
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 100, parseInt(Math.random() * 50)));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span>
      {`${words[index].substring(0, subIndex)}`}
      <span className="cursor-blink">|</span>
    </span>
  );
};

/* =========================================================
   Custom Interactive Cursor Effect
   ========================================================= */
const CustomCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    
    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{ x: cursorXSpring, y: cursorYSpring }}
      animate={{
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? "rgba(216, 255, 0, 0.1)" : "rgba(216, 255, 0, 1)",
        border: isHovering ? "1px solid rgba(216, 255, 0, 0.5)" : "0px solid rgba(216, 255, 0, 0)",
      }}
      transition={{ duration: 0.2 }}
      className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[10000] mix-blend-difference hidden md:block"
    />
  );
};

/* =========================================================
   Reusable animation primitives
   ========================================================= */
const EASE_OUT = [0.16, 1, 0.3, 1];

const FadeIn = ({ children, delay = 0, y = 30, className = "" }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Stable MagneticButton
const MagneticButton = ({ children, className = "", as = "a", ...rest }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const Comp = as === "button" ? motion.button : motion.a;

  return (
    <Comp ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ x: sx, y: sy }} className={className} {...rest}>
      {children}
    </Comp>
  );
};

const TiltCard = ({ children, className = "", max = 8 }) => {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 12 });
  const sry = useSpring(ry, { stiffness: 150, damping: 12 });
  const reduce = useReducedMotion();

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * (max * 2));
    rx.set(-(py - 0.5) * (max * 2));
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }} className={`will-anim ${className}`}>
      {children}
    </motion.div>
  );
};

const RevealText = ({ text, className = "", delay = 0, stagger = 0.06 }) => {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
          <motion.span
            className="inline-block will-anim"
            initial={reduce ? false : { y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

/* =========================================================
   Top scroll progress bar
   ========================================================= */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 });
  return <motion.div style={{ scaleX, transformOrigin: "0% 50%" }} className="fixed top-0 left-0 right-0 h-[3px] bg-[#D8FF00] z-[60]" />;
};

/* =========================================================
   Navbar
   ========================================================= */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
        className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-white pointer-events-cursor"
      >
        <a href="#" className="font-serif italic text-2xl tracking-wide pointer-events-auto">Razz Shah</a>
        <div className="hidden md:flex items-center space-x-8 text-sm lg:text-base font-medium pointer-events-auto">
          {["About", "Process", "Work", "Socials", "Contact"].map((l) => (
            <motion.a key={l} href={`#${l.toLowerCase()}`} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 18 }} className="hover:opacity-60 transition-opacity">
              {l}
            </motion.a>
          ))}
        </div>
        <button className="md:hidden z-50 pointer-events-auto p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 90% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 90% 5%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="fixed inset-0 bg-[#FAFAF7] z-40 flex flex-col items-center justify-center space-y-8 text-4xl font-serif text-black"
          >
            {["About", "Process", "Work", "Socials", "Contact"].map((l, i) => (
              <motion.a key={l} href={`#${l.toLowerCase()}`} onClick={() => setIsOpen(false)} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: EASE_OUT }}>
                {l}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* =========================================================
   Hero
   ========================================================= */
const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const portraitBlur = useTransform(scrollYProgress, [0, 1], ["0px", "6px"]);
  const portraitFilter = useTransform(portraitBlur, (b) => `blur(${b})`);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  const portraitRef = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 120, damping: 14 });
  const sry = useSpring(ry, { stiffness: 120, damping: 14 });
  
  const onPortraitMove = (e) => {
    if (reduce || !portraitRef.current) return;
    const r = portraitRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 12);
    rx.set(-(py - 0.5) * 12);
  };
  const onPortraitLeave = () => { rx.set(0); ry.set(0); };

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full pt-32 pb-24 overflow-hidden flex flex-col items-center">
      {/* Background Glow (animated) */}
      <motion.div style={reduce ? undefined : { scale: glowScale }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] md:w-[60vw] md:h-[60vw] hero-glow rounded-full blur-3xl -z-10 animate-glow-pulse" />

      {/* Top Badge */}
      <FadeIn delay={0.1}>
        <motion.div whileHover={{ scale: 1.04 }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="relative z-30 flex items-center space-x-2 text-[10px] md:text-xs uppercase tracking-widest font-medium border border-black/10 rounded-full px-4 py-2 mb-6 md:mb-8 bg-white/50 backdrop-blur-sm mx-auto pointer-events-auto">
          <motion.span animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }}>
            <Star size={12} className="text-[#A2C100]" />
          </motion.span>
          <span>Website Of The Day 2026</span>
        </motion.div>
      </FadeIn>

      {/* Typewriter Typography - Positioned absolutely in the BACKGROUND (z-0) */}
      <div className="absolute top-[18%] md:top-[16%] left-0 w-full text-center z-0 pointer-events-none px-4 flex flex-col items-center h-48 md:h-64">
        <h1 className="text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw] xl:text-[6rem] leading-[1.1] tracking-tighter font-light text-black">
          Hi I'm Razz Shah
        </h1>
      <h1 className="text-[14vw] sm:text-[11vw] md:text-[8vw] lg:text-[7.5vw] xl:text-[6.5rem] leading-[1] bg-[#F0F9C1] rounded-[50px] px-6 py-2 tracking-tighter font-serif italic text-black/90 mt-1 min-h-[1.2em]">
          <TypewriterText words={["Tech Enthusiast", "Works With AI", "Web Developer"]} />
        </h1>
      </div>

      {/* Center Image Structure - Positioned in FOREGROUND (z-20) */}
      <div className="relative w-full max-w-[1400px] mx-auto mt-[12vh] sm:mt-[14vh] md:mt-[18vh] flex justify-center items-end min-h-[45vh] md:min-h-[50vh] pointer-events-none">

        {/* Floating Element: Availability (Left) */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8, ease: EASE_OUT }} className="absolute left-2 sm:left-6 md:left-12 top-[10%] sm:top-[25%] md:top-[40%] scale-75 sm:scale-90 md:scale-100 origin-left glass-card rounded-full px-4 py-2 flex items-center space-x-2 z-30 shadow-lg pointer-events-auto">
          <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} className="flex items-center space-x-2">
            <span className="relative flex"><span className="w-2.5 h-2.5 bg-[#A2C100] rounded-full ring-pulse" /></span>
            <span className="text-sm font-medium whitespace-nowrap">Available for new opportunities</span>
          </motion.div>
        </motion.div>

        {/* Center Portrait — parallax + scale + blur + tilt */}
        <motion.div initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.1, ease: EASE_OUT }} style={reduce ? undefined : { y: portraitY, scale: portraitScale, filter: portraitFilter }} className="relative z-20 w-[85%] sm:w-[60%] md:w-[45%] max-w-[480px] will-anim pointer-events-auto">
          <motion.div ref={portraitRef} onMouseMove={onPortraitMove} onMouseLeave={onPortraitLeave} style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000 }} className="relative w-full aspect-[3/4] overflow-hidden mask-image-bottom cursor-none">
            <motion.img src={IMG_PORTRAIT} alt="Razz Shah" initial={{ scale: 2.0 }} animate={{ scale: 1.15 }} transition={{ duration: 1.4, ease: EASE_OUT }} className="w-full h-full object-cover object-top will-anim" style={{ maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)" }} />
          </motion.div>
        </motion.div>

        {/* Floating Element: Passion Text (Right) */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.8, ease: EASE_OUT }} className="absolute right-4 lg:right-12 top-[30%] max-w-[180px] lg:max-w-[200px] hidden lg:block z-30 text-right pointer-events-auto">
          <motion.p animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="text-sm text-black/70 leading-relaxed font-medium">
            passionate about creating intuitive digital experiences that connect users with value.
          </motion.p>
        </motion.div>

        {/* Floating Element: Social Proof (Bottom Left) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.8, ease: EASE_OUT }} className="absolute left-2 sm:left-6 md:left-12 bottom-0 sm:bottom-6 md:bottom-12 scale-75 sm:scale-90 md:scale-100 origin-bottom-left flex items-center space-x-3 sm:space-x-4 z-30 max-w-[220px] sm:max-w-[250px] pointer-events-auto">
          <div className="flex -space-x-3">
            {[IMG_AVATAR_1, IMG_AVATAR_2, IMG_AVATAR_3].map((src, i) => (
              <motion.img key={i} src={src} alt="client" initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.5, ease: EASE_OUT }} whileHover={{ scale: 1.15, zIndex: 5 }} className="w-10 h-10 rounded-full border-2 border-[#FAFAF7] will-anim object-cover cursor-none" />
            ))}
          </div>
          <p className="text-[10px] leading-tight text-black/60 font-medium">
            Trusted by over <strong className="text-black">200+ happy clients</strong> across residential and commercial projects.
          </p>
        </motion.div>

        {/* Floating Element: WhatsApp CTA Button (Bottom Right) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE_OUT }} className="absolute right-2 sm:right-6 md:right-12 bottom-0 sm:bottom-6 md:bottom-12 scale-75 sm:scale-90 md:scale-100 origin-bottom-right z-30 pointer-events-auto">
          <MagneticButton as="a" href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center space-x-3 bg-[#111] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-[#25D366] hover:text-white transition-colors duration-300 shadow-xl cursor-none">
            <span className="text-sm font-medium whitespace-nowrap">WhatsApp Me</span>
            <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

/* =========================================================
   Logo ticker (Scrolling Left to Right)
   ========================================================= */
const LogoTicker = () => {
  const logos = [
    { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
    { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
    { name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
    { name: 'HTML5', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
    { name: 'CSS3', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
    // { name: 'Facebook', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/facebook/facebook-original.svg' },
    // { name: 'Twitter', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/twitter/twitter-original.svg' },
    { name: 'YouTube', src: 'https://upload.wikimedia.org/wikipedia/commons/4/42/YouTube_icon_%282013-2017%29.png' },
    { name: 'Instagram', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/330px-Instagram_logo_2022.svg.png' },
  ];
  
  return (
    <div className="w-full border-y border-black/5 py-8 md:py-10 overflow-hidden bg-white/50 backdrop-blur-md relative z-10">
      {/* Duplicating multiple times to ensure a perfect infinite loop left-to-right */}
      <div className="marquee-track px-4 pointer-events-auto">
        {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
          <div key={i} className="flex items-center space-x-3 sm:space-x-4 mx-6 sm:mx-8 md:mx-10 transition-transform hover:scale-110 duration-300 cursor-none">
            <img src={logo.src} alt={logo.name} className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain drop-shadow-md" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold font-sans tracking-tight text-black/80">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* =========================================================
   Featured Gallery
   ========================================================= */
const GalleryImage = ({ src, alt, speed = -40, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [Math.abs(speed), -Math.abs(speed)]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.06]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(15% 15% 15% 15% round 24px)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease: EASE_OUT }}
      className={`overflow-hidden rounded-2xl shadow-sm will-anim ${className}`}
    >
      <motion.img src={src} alt={alt} style={reduce ? undefined : { y, scale }} className="w-full h-full object-cover object-center will-anim" />
    </motion.div>
  );
};

const FeaturedGallery = () => {
  return (
    <section className="py-16 md:py-24 px-4 w-full max-w-[1400px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: EASE_OUT }} className="relative w-full rounded-[2rem] overflow-hidden glass-card p-4 sm:p-6 md:p-8 shadow-2xl shadow-[#A2C100]/10 border border-white">
        <motion.div animate={{ opacity: [0.3, 0.55, 0.3] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 bg-gradient-to-br from-[#D8FF00]/20 to-transparent mix-blend-multiply" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 relative z-10">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <GalleryImage src={iphone_selfie} alt="Selfie" speed={-50} className="w-full aspect-[4/3] sm:aspect-video lg:aspect-[16/10]" />
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <GalleryImage src={Insta_Profile_Pic} alt="Profile" speed={-30} delay={0.1} className="w-full aspect-square sm:aspect-[4/3] lg:aspect-[3/2]" />
              <GalleryImage src={rcb} alt="RCB" speed={-35} delay={0.2} className="w-full aspect-square sm:aspect-[4/3] lg:aspect-[3/2]" />
            </div>
          </div>
          <div className="space-y-4 sm:space-y-6 flex flex-col">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3, ease: EASE_OUT }} whileHover={{ y: -4 }} className="bg-[#FAFAF7] p-4 sm:p-6 rounded-2xl border border-black/5 flex flex-col justify-center h-auto sm:min-h-[180px] lg:min-h-[200px] cursor-none">
               <GalleryImage src={motive} alt="Motive" speed={-25} delay={0.2} className="w-full aspect-video lg:aspect-[4/3]" />
            </motion.div>
            <GalleryImage src={Jacket} alt="Jacket" speed={-60} delay={0.4} className="w-full aspect-[4/5] sm:aspect-square lg:aspect-[3/4] flex-grow" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

/* =========================================================
   Philosophy
   ========================================================= */
const Philosophy = () => {
  const tags = [
    { name: "Product Design",  icon: <Palette size={14}/>,     color: "text-orange-500", bg: "bg-orange-100", pos: "top-[10%] left-[5%]" },
    { name: "Design Systems",  icon: <CheckCircle size={14}/>, color: "text-yellow-500", bg: "bg-yellow-100", pos: "top-[20%] right-[10%]" },
    { name: "UX Design",       icon: <Smartphone size={14}/>,  color: "text-blue-500",   bg: "bg-blue-100",   pos: "top-[45%] left-[8%]" },
    { name: "Usability Testing", icon: <Eye size={14}/>,       color: "text-pink-500",   bg: "bg-pink-100",   pos: "top-[50%] right-[5%]" },
    { name: "User Research",   icon: <MapPin size={14}/>,      color: "text-gray-700",   bg: "bg-gray-200",   pos: "bottom-[15%] left-[10%]" },
    { name: "Brand Identity",  icon: <PenTool size={14}/>,     color: "text-green-500",  bg: "bg-green-100",  pos: "bottom-[20%] right-[12%]" },
  ];
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const reduce = useReducedMotion();

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 px-4 relative bg-[#F9FAED] overflow-hidden min-h-[60vh] md:min-h-[70vh] flex flex-col items-center justify-center">
      <FadeIn className="text-center max-w-4xl relative z-10">
        <h2 className="text-xl md:text-3xl font-serif italic text-black/60 mb-4 md:mb-6">Hallo!</h2>
        <p className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight cursor-none">
          focus is on blending clear strategy,<br className="hidden sm:block"/>
          thoughtful design, and user<br className="hidden sm:block"/>
          empathy to <span className="font-serif italic text-outline">craft experiences<br className="hidden sm:block"/>that solve real problems</span>
        </p>
      </FadeIn>
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {tags.map((tag, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.8, ease: EASE_OUT }} style={reduce ? undefined : { rotate: rot }} className={`absolute ${tag.pos}`}>
            <motion.div animate={reduce ? undefined : { y: [0, -15, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }} whileHover={{ scale: 1.12 }} className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-black/5 will-anim cursor-none">
              <div className={`w-6 h-6 rounded-full ${tag.bg} ${tag.color} flex items-center justify-center`}>{tag.icon}</div>
              <span className="text-sm font-medium">{tag.name}</span>
            </motion.div>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 sm:mt-12 flex flex-wrap justify-center gap-2 sm:gap-3 lg:hidden relative z-10 max-w-lg">
        {tags.map((tag, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5, ease: EASE_OUT }} className="flex items-center space-x-2 bg-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full shadow-sm border border-black/5">
            <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${tag.bg} ${tag.color} flex items-center justify-center`}>{React.cloneElement(tag.icon, { size: 12 })}</div>
            <span className="text-xs sm:text-sm font-medium">{tag.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* =========================================================
   Process
   ========================================================= */
const Process = () => {
  const steps = [
    { num: "01", title: "Discover", desc: "Understanding your goals, users, and challenges through research and strategy." },
    { num: "02", title: "Design",   desc: "Transforming insights into intuitive, beautiful, and functional product experiences." },
    { num: "03", title: "Deliver",  desc: "Testing, refining, and launching the final product with clarity and precision." },
  ];
  const lineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ["start 80%", "end 30%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="py-20 md:py-24 px-4 bg-[#FAFAF7] relative cursor-none">
      <div className="text-center mb-16 md:mb-24">
        <FadeIn><p className="text-sm font-serif italic text-black/60 mb-2">/ Our Projects Explained</p></FadeIn>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight"><RevealText text="Here's how it works" /></h2>
      </div>
      <div ref={lineRef} className="max-w-[1200px] mx-auto relative">
        <motion.div style={{ scaleX: lineScale, transformOrigin: "0% 50%" }} className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#A2C100]/70 to-transparent -z-10 hidden lg:block" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 relative">
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.15} className={`relative z-10 flex flex-col ${i === 1 ? 'lg:-mt-16' : i === 2 ? 'lg:mt-16' : ''}`}>
              <TiltCard className="h-full" max={6}>
                <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 250, damping: 18 }} className="glass-card bg-white/80 p-8 sm:p-10 rounded-[2rem] h-full border border-white/50 shadow-xl shadow-black/5">
                  <motion.span initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.2 + 0.1, ease: EASE_OUT }} className="text-4xl sm:text-5xl md:text-6xl font-light mb-6 sm:mb-8 block text-black/80">
                    {step.num}
                  </motion.span>
                  <h3 className="text-xl sm:text-2xl font-serif italic mb-3 sm:mb-4">{step.title}</h3>
                  <p className="text-sm text-black/60 leading-relaxed">{step.desc}</p>
                </motion.div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   Testimonials
   ========================================================= */
const Testimonials = () => {
  const reviews = [
    { text: "Working with Razz Shah was seamless from start to finish. He understood our goals quickly, asked the right questions, and delivered a design system that scaled perfectly with our growing modern best app.", name: "Daniel Reed", role: "Founder at NovaLabs", img: IMG_AVATAR_2 },
    { text: "Razz Shah brought our product vision to life with incredible attention to detail. His ability to balance business needs with user empathy made our platform not just beautiful — but genuinely useful.", name: "Sarah Nguyen", role: "Product Manager at FlowSync", img: IMG_AVATAR_3 },
  ];

  return (
    <section className="py-20 md:py-24 px-4 max-w-[1200px] bg-[#F9FAED] mx-auto border-t border-black/5 cursor-none">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 lg:gap-24">
        {reviews.map((review, i) => (
          <FadeIn key={i} delay={i * 0.2} className="relative">
            <motion.span initial={{ scale: 0, rotate: -30, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE_OUT }} className="absolute -top-6 -left-2 sm:-left-4 text-5xl sm:text-6xl font-serif text-black/10">"</motion.span>
            <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 relative z-10"><RevealText text={review.text} stagger={0.015} /></p>
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4, ease: EASE_OUT }} className="flex items-center space-x-4">
              <motion.img whileHover={{ scale: 1.1 }} src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
              <div><h4 className="text-sm font-bold">{review.name}</h4><p className="text-xs text-black/60">{review.role}</p></div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

/* =========================================================
   Selected Works
   ========================================================= */
const WorkCard = ({ project, index }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.08]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { y }} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1, delay: index * 0.1, ease: EASE_OUT }} className="group cursor-none will-anim">
      <TiltCard className="relative overflow-hidden rounded-[1.5rem] mb-4 sm:mb-6 bg-gray-100 aspect-[4/3] sm:aspect-video lg:aspect-[4/3]" max={5}>
        <motion.div initial={{ clipPath: "inset(100% 0% 0% 0%)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.05 + index * 0.1 }} className="w-full h-full will-anim">
          <motion.img src={project.img} alt={project.title} style={reduce ? undefined : { scale: imgScale }} whileHover={{ scale: 1.12 }} transition={{ duration: 0.8, ease: EASE_OUT }} className="w-full h-full object-cover object-top will-anim" />
        </motion.div>
      </TiltCard>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 px-1">
        <h3 className="text-lg sm:text-xl font-medium overflow-hidden">
          <motion.span initial={{ y: "110%" }} whileInView={{ y: "0%" }} viewport={{ once: true }} transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.3 + index * 0.1 }} className="inline-block">{project.title}</motion.span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, j) => (
            <motion.span key={j} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 + j * 0.1, ease: EASE_OUT }} className="text-[10px] uppercase tracking-wider px-3 py-1 bg-white border border-black/10 rounded-full text-black/60 whitespace-nowrap">{tag}</motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const SelectedWorks = () => {
  const projects = [
    { img: IMG_UI_1, title: "Finvera Dashboard",        tags: ["Fintech", "Web Design"] },
    { img: IMG_UI_3, title: "Havenly Real Estate",      tags: ["Web App", "UX/UI Design"] },
    { img: IMG_UI_2, title: "Cluvia Learning Platform", tags: ["EdTech",  "Mobile Design"] },
    { img: IMG_UI_4, title: "Trusten M-Banking",        tags: ["Fintech", "UI System"] },
  ];

  return (
    <section id="work" className="py-20 md:py-24 px-4 cursor-none">
      <div className="text-center mb-12 sm:mb-16">
        <FadeIn><p className="text-sm font-serif italic text-black/60 mb-2">/ Best Projects</p></FadeIn>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight"><RevealText text="Selected Works" /></h2>
      </div>
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-12 gap-y-12 sm:gap-y-16">
        {projects.map((project, i) => <WorkCard key={i} project={project} index={i} />)}
      </div>
    </section>
  );
};

/* =========================================================
   About
   ========================================================= */
const About = () => {
  const experience = [
    { role: "Website Developer",   company: "Nova Digital Creative", date: "2023 → 2026" },
    { role: "UI/UX Designer",      company: "Flowbase Agency",       date: "2022 → 2026" },
    { role: "Visual Designer",     company: "Vexa Labs",             date: "2021 → 2026" },
    { role: "Junior UX Researcher",company: "Orbit Creative",        date: "2020 → 2026" },
  ];
  const imgRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.08]);
  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" className="py-20 md:py-32 px-4 bg-[#F9FAED] max-w-[1400px] mx-auto rounded-[2rem] sm:rounded-[3rem] cursor-none">
      <div className="text-center mb-16 md:mb-24">
        <FadeIn><p className="text-sm font-serif italic text-black/60 mb-2">/ Who Am I</p></FadeIn>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight">
          <RevealText text="Pushing Boundaries " />
          <span className="font-serif italic text-black/40"><RevealText text="since 2020" delay={0.4} /></span>
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center lg:items-start px-2 sm:px-4">
        <FadeIn className="relative w-full max-w-lg mx-auto lg:max-w-none">
          <div ref={imgRef} className="rounded-[2rem] overflow-hidden bg-black w-full aspect-square lg:aspect-[4/3] relative shadow-lg">
            <motion.img src={IMG_PORTRAIT_2} alt="Profile" style={reduce ? undefined : { scale: imgScale, y: imgY }} className="w-full h-full object-cover object-center opacity-100 will-anim" />
          </div>
          <div className="mt-6 flex justify-between items-center px-2">
            <div className="flex space-x-3 sm:space-x-4">
              {[Hash, Users, Camera].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ scale: 1.15, rotate: 6 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} className="p-2 border border-black/10 rounded-full hover:bg-black hover:text-white transition-colors block cursor-none pointer-events-auto">
                  <Icon size={16} className="sm:w-[18px] sm:h-[18px]" />
                </motion.a>
              ))}
            </div>
            <div className="text-right text-xs sm:text-sm"><p className="font-bold">Razz Shah</p><p className="text-black/60">Website Developer</p></div>
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="flex flex-col justify-center h-full">
          <p className="text-base sm:text-lg md:text-xl font-light leading-relaxed mb-10 sm:mb-16 text-black/80">
            <RevealText text="A Website Developer passionate about creating intuitive digital experiences. I've collaborated with startups to design products that blend usability and aesthetics, focusing on solving problems through a design thinking journey process." stagger={0.012} />
          </p>
          <div className="space-y-0">
            {experience.map((exp, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: i * 0.1, ease: EASE_OUT }} whileHover={{ x: 6 }} className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-5 sm:py-6 border-b border-black/10 group hover:border-black/30 transition-colors gap-2 sm:gap-0 cursor-none">
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 w-full sm:w-auto">
                  <h4 className="text-base sm:text-lg font-medium group-hover:text-[#A2C100] transition-colors">{exp.role}</h4>
                  <span className="text-xs sm:text-sm text-black/50 font-serif italic">{exp.company}</span>
                </div>
                <span className="text-xs sm:text-sm font-mono text-black/40">{exp.date}</span>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

/* =========================================================
   Social Media Section
   ========================================================= */
const SocialMedia = () => {
  const socials = [
    { name: "Facebook", icon: IconFacebook, url: CONTACT_INFO.facebook, hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]" },
    { name: "Instagram", icon: IconInstagram, url: CONTACT_INFO.instagram, hoverClass: "hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F]" },
    { name: "Twitter", icon: IconTwitter, url: CONTACT_INFO.twitter, hoverClass: "hover:bg-black hover:text-white hover:border-black" },
    { name: "YouTube", icon: IconYoutube, url: CONTACT_INFO.youtube, hoverClass: "hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]" },
    { name: "GitHub", icon: IconGithub, url: CONTACT_INFO.github, hoverClass: "hover:bg-[#333333] hover:text-white hover:border-[#333333]" },
    { name: "LinkedIn", icon: IconLinkedin, url: CONTACT_INFO.linkedin, hoverClass: "hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]" },
  ];

  return (
    <section id="socials" className="py-24 md:py-32 px-4 max-w-[1400px] mx-auto cursor-none">
      <div className="text-center mb-16 md:mb-20">
        <FadeIn><p className="text-sm font-serif italic text-black/60 mb-2">/ My Digital Presence</p></FadeIn>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight"><RevealText text="Connect With Me" /></h2>
      </div>
      
      {/* Updated to grid-cols-1 for mobile, providing massive readable buttons that stack neatly */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
        {socials.map((s, i) => {
          const Icon = s.icon; 
          return (
            <FadeIn key={i} delay={i * 0.15}> {/* Stagger delay applies perfectly one by one */}
              <MagneticButton as="a" href={s.url} target="_blank" rel="noopener noreferrer" className={`flex flex-col items-center justify-center p-6 sm:p-8 lg:p-10 rounded-[2rem] border border-black/5 transition-all duration-300 shadow-sm bg-white glass-card group cursor-none pointer-events-auto ${s.hoverClass}`}>
                <div className="mb-3 sm:mb-4 lg:mb-6 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={36} strokeWidth={1.5} />
                </div>
                <span className="font-medium text-lg sm:text-xl">{s.name}</span>
              </MagneticButton>
            </FadeIn>
          )
        })}
      </div>
    </section>
  );
};

/* =========================================================
   CTA
   ========================================================= */
const CTA = () => {
  const reduce = useReducedMotion();
  return (
    <section id="contact" className="relative py-28 md:py-40 overflow-hidden flex flex-col items-center text-center px-4 cursor-none">
      <motion.div animate={reduce ? undefined : { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-0 cta-glow opacity-80 -z-10" />
      <FadeIn>
        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-4 sm:mb-6 text-black"><RevealText text="Let's Make It Happen" /></h2>
        <p className="text-base sm:text-lg md:text-xl text-black/70 max-w-2xl mx-auto mb-10 sm:mb-12 font-light px-2">
          Always open to new opportunities, collaborations, and creative challenges. Let's work together to bring your ideas to life.
        </p>
        
        {/* Dual action buttons for WhatsApp and Mail */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pointer-events-auto">
          {/* WhatsApp Button */}
          <MagneticButton as="a" href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto group inline-flex items-center justify-center space-x-3 bg-[#25D366] text-white px-8 py-4 rounded-full shadow-2xl shadow-[#25D366]/20 hover:bg-[#128C7E] transition-colors duration-300 cursor-none">
            <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-base font-medium">WhatsApp Me</span>
          </MagneticButton>

          {/* Email Button */}
          <MagneticButton as="a" href={CONTACT_INFO.email} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto group inline-flex items-center justify-center space-x-3 bg-[#111] text-white px-8 py-4 rounded-full shadow-2xl shadow-black/20 hover:bg-[#A2C100] hover:text-black transition-colors duration-300 cursor-none">
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-base font-medium">Email Me</span>
          </MagneticButton>
        </div>
      </FadeIn>
    </section>
  );
};

/* =========================================================
   Footer
   ========================================================= */
const Footer = () => {
  return (
    <footer className="bg-[#FAFAF7] pt-16 pb-8 px-4 md:px-12 cursor-none">
      <div className="w-full max-w-[1400px] mx-auto flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-black/10 text-xs md:text-sm text-black/50 gap-4 sm:gap-0">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center sm:text-left pointer-events-auto">
          © 2026 Razz Shah. All rights reserved.
        </motion.p>
        <div className="flex space-x-4 sm:space-x-6 pointer-events-auto">
          <motion.a whileHover={{ y: -2 }} href="#" className="hover:text-black transition-colors cursor-none">Privacy Policy</motion.a>
          <motion.a whileHover={{ y: -2 }} href="#" className="hover:text-black transition-colors cursor-none">Terms of Service</motion.a>
        </div>
      </div>
    </footer>
  );
};

/* =========================================================
   Main App
   ========================================================= */
export default function PortfolioApp() {
  return (
    <>
      <style>{themeStyles}</style>
      <div className="bg-noise" /> {/* Global page noise effect added here */}
      <CustomCursor />
      <ScrollProgress />
      <div className="selection:bg-[#D8FF00] selection:text-black">
        <Navbar />
        <main>
          <Hero />
          <LogoTicker />
          <FeaturedGallery />
          <Philosophy />
          <Process />
          <Testimonials />
          <SelectedWorks />
          <About />
          <SocialMedia />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}