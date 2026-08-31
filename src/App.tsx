import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, MapPin, Calendar, Clock, Heart, ChevronLeft, ChevronRight, Menu, X, Phone, MessageCircle } from "lucide-react";
import emailjs from '@emailjs/browser';
import {
  flowerbanquet,
  holdinghands,
  hug,
  hug2,
  juniorRita,
  junior,
  Rita,
  Rita2,
  dresscode,
  dresscode2,
  dresscode3,
  dresscode4,
  dresscode5
} from "./assets/index";

export default function App() {
  const weddingDate = new Date(2026, 7, 15, 10, 0, 0);

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = weddingDate.getTime() - now.getTime();

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formRef.current) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Replace the 'YOUR_*' strings below with the actual IDs from your EmailJS dashboard
    emailjs
      .sendForm("service_m4scwx9", "template_e2kl2nw", formRef.current, {
        publicKey: "nZS5KPFAg8PLfqlAp",
      })
      .then(
        () => {
          setSubmitStatus("success");
          formRef.current?.reset();
        },
        (error) => {
          console.error("FAILED...", error.text);
          setSubmitStatus("error");
        },
      )
      .finally(() => setIsSubmitting(false));
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const galleryImages = [
    juniorRita,
    hug,
    hug2,
    flowerbanquet,
    holdinghands,
    junior,
    Rita,
    Rita2,
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(1);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 4000);
    return () => clearInterval(interval);
  }, []);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const styles = {
    fontSerif: { fontFamily: "'Playfair Display', serif" },
    fontSans: { fontFamily: "'Montserrat', sans-serif" },
    textOlive: { color: '#8b8c3c' },
    bgIvory: { backgroundColor: '#f5f0d8' },
    bgNavy: { backgroundColor: '#1e2a3a' },
    bgSteel: { backgroundColor: '#2e4558' }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div
      className="font-sans text-stone-800 antialiased"
      style={styles.bgIvory}
    >
      <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between md:justify-center items-center text-xs uppercase tracking-[0.2em] transition-colors duration-300 bg-linear-to-b from-black/50 to-transparent text-white/90">
        <div className="hidden md:flex space-x-8 font-medium">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#story" className="hover:text-white transition-colors">
            Our Story
          </a>
          <a href="#details" className="hover:text-white transition-colors">
            Details
          </a>
          <a href="#dresscode" className="hover:text-white transition-colors">
            Dress Code
          </a>
          <a href="#gallery" className="hover:text-white transition-colors">
            Gallery
          </a>
          <a href="#rsvp" className="hover:text-white transition-colors">
            RSVP
          </a>
        </div>

        <div className="md:hidden flex justify-between w-full items-center z-50 relative">
          <a
            href="#home"
            className="text-white hover:text-white/80 transition-colors font-medium"
          >
            HOME
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-white/80 transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-stone-900/95 flex flex-col items-center justify-center text-white space-y-8 uppercase tracking-[0.2em] text-sm"
          >
            <a
              href="#home"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              Home
            </a>
            <a
              href="#story"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              Our Story
            </a>
            <a
              href="#details"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              Details
            </a>
            <a
              href="#dresscode"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              Dress Code
            </a>
            <a
              href="#gallery"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              Gallery
            </a>
            <a
              href="#rsvp"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-[#8b8c3c] transition-colors"
            >
              RSVP
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="home"
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-stone-900/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80"
          alt="Couple background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-20 text-center text-white top-12">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-xs tracking-[0.3em] uppercase mb-4"
          >
            We're getting married
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-7xl md:text-9xl font-light mb-6 tracking-wide drop-shadow-md"
            style={styles.fontSerif}
          >
            Junior
            <br className="md:hidden" />
            <span className="text-white/60 italic text-6xl md:text-9xl my-4 md:my-0 md:mx-6">
              &
            </span>
            <br className="md:hidden" />
            Rita
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-xl italic mb-16 tracking-wider"
            style={styles.fontSerif}
          >
            15th August, 2026
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex justify-center gap-4 md:gap-6"
          >
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center">
                <div className="w-16 h-20 md:w-20 md:h-24 border border-white/20 rounded bg-white/5 backdrop-blur-md flex items-center justify-center mb-4 transition-transform hover:scale-105 duration-300 shadow-xl">
                  <span
                    className="text-3xl md:text-4xl font-light"
                    style={styles.fontSerif}
                  >
                    {value.toString().padStart(2, "0")}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-widest opacity-80">
                  {unit}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="flex justify-center mt-12"
          >
            <button
              onClick={() => {
                setIsPlaying(true);
                document
                  .getElementById("story")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex flex-col items-center gap-3 text-white/80 hover:text-white transition-colors duration-300"
            >
              <span className="text-xs uppercase tracking-widest font-medium cursor-pointer pb-5">
                Click To Enter our journey
              </span>
              <div className="w-8 h-12 border border-white/40 rounded-full flex justify-center p-2 group-hover:border-white/80 transition-colors animate-bounce">
                <div className="w-1.5 h-1.5 bg-white rounded-full" />
              </div>
            </button>
          </motion.div>
        </div>

        <div className="fixed bottom-6 right-6 z-100">
          <audio
            ref={audioRef}
            loop={true}
            onEnded={() => {
              if (audioRef.current) {
                audioRef.current.currentTime = 0;
                audioRef.current.play();
              }
            }}
            src="/music.mp3"
            preload="auto"
          />
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-[#2e4558] hover:bg-[#1e2a3a] text-white shadow-2xl px-5 py-3 rounded-full flex items-center gap-2 text-xs font-medium transition-all duration-300"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 -ml-0.5" />
            ) : (
              <Play className="w-4 h-4 -ml-0.5" />
            )}
            {isPlaying ? "Pause" : "Play"}
          </button>
        </div>
      </section>

      <section id="story" className="py-10 px-8 md:px-20 max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-10"
        >
          <p
            className="text-[10px] tracking-[0.3em] uppercase mb-4"
            style={styles.textOlive}
          >
            Our Love Story
          </p>
          <h2
            className="text-5xl md:text-6xl mb-6 text-[#1e2a3a]"
            style={styles.fontSerif}
          >
            How It All Began
          </h2>
          <div className="w-20 h-px bg-[#8b8c3c] mx-auto opacity-40" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-white/50 rounded-xl rounded-tr-[100px] rounded-bl-[100px] z-0 blur-xl" />
            <img
              src={hug2}
              alt="Junior and Rita at sunset"
              className="rounded-xl rounded-tr-[80px] rounded-bl-[80px] shadow-2xl relative z-10 w-full object-cover aspect-4/5"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-[#2e4558] space-y-6 text-sm md:text-base leading-loose font-light"
          >
            <p>
              Junior met Rita on the 11th of September 2024, and from that very
              moment, he knew she was the one. What began as a simple meeting
              blossomed into a deep, genuine, and unwavering love. Rita’s beauty
              shines both inside and out—graceful, kind, prayerful, and full of
              warmth. Together, they have faced life’s highs and lows, always
              choosing patience, understanding, and each other.
            </p>
            <p>
              Their love is rooted in faith, guided by God, and strengthened by
              mutual respect and admiration. Well-mannered and gentle in spirit,
              Rita effortlessly won the hearts of Junior’s family, just as he
              did hers. They are a perfect reflection of a beautiful, grounded
              couple—united in love, purpose, and values. On the 22nd of
              December, they got engaged, and Junior faithfully kept his
              promise, continuing to cherish and honor their journey together.
            </p>

            <div className="pt-6 italic border-l-2 border-[#8b8c3c] pl-6 my-8 text-sm text-stone-500">
              "You have brought joy, peace, and purpose into my life. Loving you
              is the easiest choice I’ve ever made, and I look forward to a
              future filled with love, growth, and faith by your side."
              <span className="block mt-3 font-medium not-italic text-[10px] uppercase tracking-[0.2em] text-[#8b8c3c]">
                — Junior Magama
              </span>
            </div>

            <div className="pt-2 italic border-l-2 border-[#8b8c3c] pl-6 mb-8 text-sm text-stone-500">
              "From my heart, I am truly grateful for the love we share. Junior,
              you have been my safe place, my answered prayer and my greatest
              blessing. I look forward to building a life filled with laughter,
              growth and unwavering faith by your side."
              <span className="block mt-3 font-medium not-italic text-[10px] uppercase tracking-[0.2em] text-[#8b8c3c]">
                — Rita Chinhengo
              </span>
            </div>

            <div className="flex items-center gap-6 mt-12 pt-4">
              <div className="flex-1 h-px bg-[#8b8c3c]/20" />
              <span
                className="text-xl tracking-widest font-light"
                style={{ ...styles.textOlive, ...styles.fontSerif }}
              >
                J & R
              </span>
              <div className="flex-1 h-px bg-[#8b8c3c]/20" />
            </div>
          </motion.div>
        </div>
      </section>

      <section id="gallery" className="py-10 pb-20 overflow-hidden relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <h2 className="text-5xl text-[#1e2a3a]" style={styles.fontSerif}>
            Gallery
          </h2>
        </motion.div>

        <div className="flex justify-center items-center h-125 relative w-full max-w-6xl mx-auto px-4 md:px-12 overflow-hidden">
          <button
            onClick={prevImage}
            className="absolute left-4 md:left-8 z-30 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-colors shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="relative w-full h-100 md:h-125 flex justify-center items-center">
            {galleryImages.map((src, index) => {
              let offset = index - currentImageIndex;
              if (offset > 2) offset -= 5;
              if (offset < -2) offset += 5;

              const isCenter = offset === 0;
              const isEdge = Math.abs(offset) === 1;

              return (
                <motion.img
                  key={index}
                  src={src}
                  animate={{
                    x: `${offset * 75}%`,
                    scale: isCenter ? 1 : isEdge ? 0.8 : 0.6,
                    opacity: isCenter ? 1 : isEdge ? 0.6 : 0,
                    zIndex: isCenter ? 20 : isEdge ? 10 : 0,
                    filter: isCenter ? "blur(0px)" : "blur(2px)",
                  }}
                  transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  onClick={() => {
                    if (offset === -1) prevImage();
                    if (offset === 1) nextImage();
                  }}
                  className={`absolute w-64 md:w-96 h-87 md:h-125 object-cover rounded-xl shadow-2xl border-[6px] border-white ${isEdge ? "cursor-pointer hover:opacity-80 transition-opacity" : ""}`}
                  alt={`Gallery wedding ${index}`}
                />
              );
            })}
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 md:right-8 z-30 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-colors shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      <section
        id="details"
        className="py-12 px-4 md:px-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img
            src={holdinghands}
            alt="Details background"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-stone-900/60" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl p-6 md:p-12 shadow-2xl border border-white/20 rounded-3xl relative z-10 text-white"
        >
          <div className="text-center mb-8">
            <p className="text-[10px] tracking-[0.3em] uppercase mb-2 text-[#8b8c3c]">
              Join Us
            </p>
            <h2
              className="text-4xl md:text-5xl mb-6 text-white"
              style={styles.fontSerif}
            >
              Wedding Details
            </h2>
            <div className="w-16 h-px bg-[#8b8c3c] mx-auto opacity-50 mb-6" />

            <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-5 h-5 text-[#8b8c3c]" />
            </div>
            <h3
              className="text-2xl md:text-3xl text-white"
              style={styles.fontSerif}
            >
              The Wedding Celebration
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-6 text-center text-white/80 mb-8 relative">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-4 h-4 text-[#8b8c3c]" />
              </div>
              <p className="text-[10px] tracking-[0.2em] uppercase mb-3 text-[#8b8c3c]">
                Date
              </p>
              <p className="text-xl text-white" style={styles.fontSerif}>
                15th August 2026
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-4 h-4 text-[#8b8c3c]" />
              </div>
              <p className="text-[10px] tracking-[0.2em] uppercase mb-3 text-[#8b8c3c]">
                Time
              </p>
              <p className="text-xl text-white" style={styles.fontSerif}>
                10:00 AM
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center mb-4">
                <MapPin className="w-4 h-4 text-[#8b8c3c]" />
              </div>
              <p className="text-[10px] tracking-[0.2em] uppercase mb-3 text-[#8b8c3c]">
                Venue
              </p>
              <p className="text-xl text-white" style={styles.fontSerif}>
                Shiloh Gardens
              </p>
            </div>
          </div>

          <div className="text-center text-sm p-6 bg-white/5 border border-white/20 rounded-xl max-w-sm mx-auto text-white shadow-inner">
            <p className="mb-2">
              People should be seated by{" "}
              <strong className="text-[#8b8c3c]">10:00 AM</strong>
            </p>
            <div className="w-12 h-px bg-[#8b8c3c]/50 mx-auto my-3" />
            <p>
              Ceremony begins at{" "}
              <strong className="text-[#8b8c3c]">10:30 AM</strong>
            </p>
          </div>
        </motion.div>
      </section>

      <section className="py-10 px-4 bg-white/50">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-5xl mx-auto text-center"
        >
          <h3 className="text-4xl mb-4 text-[#1e2a3a]" style={styles.fontSerif}>
            Find Your Way to Us
          </h3>
          <p className="text-sm text-stone-500 mb-12 font-light">
            Shiloh Gardens, Strathaven, Harare, Zimbabwe
          </p>

          <div className="w-full h-96 bg-stone-200 rounded-xl overflow-hidden shadow-lg relative border border-stone-300">
            {/* Map Embed */}
            <iframe
              src="https://maps.google.com/maps?q=Shiloh%20Gardens,%20Strathaven,%20Harare,%20Zimbabwe&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              allowFullScreen
              aria-hidden="false"
              tabIndex={0}
              className="w-full h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#1e2a3a]/90 to-transparent p-8 flex justify-between items-end pointer-events-none">
              <div className="text-left text-white pointer-events-auto">
                <p
                  className="text-2xl font-light mb-1"
                  style={styles.fontSerif}
                >
                  Shiloh Gardens
                </p>
                <p className="text-xs font-light text-white/80">
                  Strathaven, Harare
                </p>
              </div>
              <a
                href="https://maps.google.com/maps?q=Shiloh%20Gardens,%20Strathaven,%20Harare,%20Zimbabwe"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/20 hover:bg-white/30 border border-white/40 backdrop-blur-md px-6 py-3 rounded text-white text-xs uppercase tracking-widest transition-colors flex items-center gap-2 font-medium pointer-events-auto"
              >
                Get Directions <MapPin className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <span className="px-6 py-3 bg-white border border-stone-200 rounded-full text-xs text-stone-600 flex items-center gap-2 shadow-sm">
              <MapPin className="w-4 h-4 text-[#8b8c3c]" />
              Shiloh Gardens
            </span>
          </div>
        </motion.div>
      </section>

      <section
        id="dresscode"
        className="py-16 px-4 md:px-8 text-center max-w-6xl mx-auto"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <p
            className="text-[10px] tracking-[0.3em] uppercase mb-4"
            style={styles.textOlive}
          >
            What to Wear
          </p>
          <h2
            className="text-4xl md:text-5xl mb-4 text-[#1e2a3a]"
            style={styles.fontSerif}
          >
            Dress Code: Elegant Formal
          </h2>
          <p
            className="text-lg md:text-xl italic mb-10 text-[#8b8c3c]"
            style={styles.fontSerif}
          >
            Theme:{" "}
            <span className="opacity-80">Black, White and Champagne</span>
          </p>

          <p className="text-[#2e4558] mb-12 text-sm font-light leading-relaxed max-w-2xl mx-auto">
            Black, White or Champagne Tuxedo for Gents · Formal Floor-Length
            Dresses for Ladies.
            <br />
            We kindly ask guests to dress in our wedding colours.
          </p>

          <h3 className="text-2xl mb-8 text-[#1e2a3a]" style={styles.fontSerif}>
            Our Colour Palette
          </h3>

          <div className="relative w-full max-w-4xl mx-auto mb-12 rounded-xl overflow-hidden shadow-xl border-4 border-white/50 bg-[#e6ceb1]">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600164319491-03f4ae6bc8ea?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
            <div className="grid grid-cols-3 h-48 md:h-64 relative z-10 px-4 py-8 gap-1 md:gap-2">
              <div className="bg-black flex flex-col justify-end p-2 md:p-4 text-white/80 text-[10px] md:text-xs text-left">
                <span className="font-medium uppercase tracking-widest block">
                  #000000
                </span>
                <span className="font-medium uppercase tracking-widest block opacity-70">
                  BLACK
                </span>
              </div>
              <div className="bg-white flex flex-col justify-end p-2 md:p-4 text-stone-800/80 text-[10px] md:text-xs text-left">
                <span className="font-medium uppercase tracking-widest block">
                  #FFFFFF
                </span>
                <span className="font-medium uppercase tracking-widest block opacity-70">
                  WHITE
                </span>
              </div>
              <div className="bg-[#F7E7CE] flex flex-col justify-end p-2 md:p-4 text-stone-800/80 text-[10px] md:text-xs text-left">
                <span className="font-medium uppercase tracking-widest block">
                  #F7E7CE
                </span>
                <span className="font-medium uppercase tracking-widest block opacity-70">
                  CHAMPAGNE
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-xs text-[#2e4558] tracking-wider mb-20">
            {[
              { hex: "#000000", name: "Black", desc: "Classic & Bold" },
              {
                hex: "#FFFFFF",
                name: "White",
                desc: "Pure & Elegant",
                border: true,
              },
              {
                hex: "#F7E7CE",
                name: "Champagne",
                desc: "Soft & Luxurious",
                border: true,
              },
            ].map((color) => (
              <motion.div
                key={color.name}
                className="flex flex-col items-center"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full mb-4 shadow-md ${color.border ? "border border-[#e6ceb1]/50" : ""}`}
                  style={{ backgroundColor: color.hex }}
                />
                <span
                  className="font-medium text-stone-600 mb-1"
                  style={styles.fontSerif}
                >
                  {color.name}
                </span>
                <span className="text-[8px] md:text-[9px] opacity-60 uppercase tracking-[0.2em] max-w-30">
                  {color.desc}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="mb-16">
            <h3
              className="text-xl md:text-2xl mb-8 text-[#2e4558]"
              style={styles.fontSerif}
            >
              Inspiration
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {[
                { img: dresscode, text: "Black Floor-Length Gowns" },
                { img: dresscode3, text: "Black Suit & Champagne Gown" },
                { img: dresscode2, text: "Classic Black Tuxedo" },
                { img: dresscode4, text: "Black Double-Breasted Suit" },
                { img: dresscode5, text: "Black Embellished Gown" },
                { img: dresscode, text: "Elegant Black Dresses" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-lg group"
                >
                  <img
                    src={item.img}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 via-black/40 to-transparent pt-12 pb-3 px-3 text-left">
                    <p className="text-white/90 text-[9px] uppercase tracking-widest font-medium leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p
            className="text-xs md:text-sm italic text-stone-500 max-w-2xl mx-auto"
            style={styles.fontSerif}
          >
            Feel free to accessorise within the colour palette. We can't wait to
            see you looking fabulous!
          </p>
        </motion.div>
      </section>

      <section id="rsvp" className="py-10 px-4 md:px-8 mt-12 bg-[#1a2332]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mx-auto text-white text-center"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase mb-6 text-[#8b8c3c]">
            Be Our Guest
          </p>
          <h2
            className="text-5xl md:text-7xl mb-10 font-light"
            style={styles.fontSerif}
          >
            RSVP
          </h2>

          <div className="w-16 h-px bg-white/20 mx-auto mb-10" />

          <p className="text-white/80 leading-loose mb-6 font-light text-sm md:text-base max-w-xl mx-auto">
            We would be honoured to have you celebrate this milestone with us.
            Please let us know if you can make it.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-8">
            <span className="text-xs tracking-[0.15em] uppercase text-white/50 border border-white/10 px-4 py-1.5 rounded-full bg-white/5">
              Strictly by invitation
            </span>
            <span className="text-xs tracking-[0.15em] uppercase text-white/50 border border-white/10 px-4 py-1.5 rounded-full bg-white/5">
              Strictly no children
            </span>
          </div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#8b8c3c] font-medium mb-16">
            Please RSVP by 15 July 2026
          </p>

          <form
            ref={formRef}
            className="text-left bg-white/5 backdrop-blur-xl border border-white/10 p-8 md:p-16 rounded-2xl shadow-2xl relative overflow-hidden"
            onSubmit={handleRSVPSubmit}
          >
            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 z-20 bg-[#1a2332]/95 flex flex-col items-center justify-center p-8 text-center backdrop-blur-md"
              >
                <Heart className="w-12 h-12 text-[#8b8c3c] mb-4 fill-[#8b8c3c]" />
                <h3
                  className="text-2xl text-white mb-2"
                  style={styles.fontSerif}
                >
                  Thank You!
                </h3>
                <p className="text-white/70 font-light text-sm max-w-sm">
                  Your RSVP has been securely received.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-8 text-xs tracking-widest uppercase border border-[#8b8c3c] text-[#8b8c3c] px-6 py-2 rounded-full hover:bg-[#8b8c3c] hover:text-white transition-colors"
                >
                  Close
                </button>
              </motion.div>
            )}

            {submitStatus === "error" && (
              <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-200 text-sm rounded-lg text-center">
                Something went wrong trying to send your RSVP. Please try again!
              </div>
            )}

            <div className="space-y-6 mb-12">
              <label className="text-[11px] uppercase tracking-widest text-white/50 block font-medium">
                Will you be attending? <span className="text-red-400">*</span>
              </label>
              <div className="flex gap-8">
                <label className="flex items-center gap-3 text-sm font-light cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="radio"
                      name="attending"
                      value="Joyfully Accept"
                      required
                      className="peer appearance-none w-5 h-5 border border-white/30 rounded-full checked:border-[#8b8c3c] cursor-pointer transition-colors"
                    />
                    <div className="absolute w-2.5 h-2.5 bg-[#8b8c3c] rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="group-hover:text-white/80 transition-colors">
                    Joyfully Accept
                  </span>
                </label>
                <label className="flex items-center gap-3 text-sm font-light cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="radio"
                      name="attending"
                      value="Regretfully Decline"
                      required
                      className="peer appearance-none w-5 h-5 border border-white/30 rounded-full checked:border-[#8b8c3c] cursor-pointer transition-colors"
                    />
                    <div className="absolute w-2.5 h-2.5 bg-[#8b8c3c] rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="group-hover:text-white/80 transition-colors">
                    Regretfully Decline
                  </span>
                </label>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <label className="text-[11px] uppercase tracking-widest text-white/50 block font-medium">
                Guest of <span className="text-red-400">*</span>
              </label>
              <div className="flex gap-8">
                <label className="flex items-center gap-3 text-sm font-light cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="radio"
                      name="side"
                      value="Bride (Rita)"
                      required
                      className="peer appearance-none w-5 h-5 border border-white/30 rounded-full checked:border-white/80 cursor-pointer transition-colors"
                    />
                    <div className="absolute w-2.5 h-2.5 bg-white/80 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="group-hover:text-white/80 transition-colors">
                    Bride (Rita)
                  </span>
                </label>
                <label className="flex items-center gap-3 text-sm font-light cursor-pointer group">
                  <div className="relative flex items-center justify-center w-5 h-5">
                    <input
                      type="radio"
                      name="side"
                      value="Groom (Junior)"
                      required
                      className="peer appearance-none w-5 h-5 border border-white/30 rounded-full checked:border-white/80 cursor-pointer transition-colors"
                    />
                    <div className="absolute w-2.5 h-2.5 bg-white/80 rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="group-hover:text-white/80 transition-colors">
                    Groom (Junior)
                  </span>
                </label>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="user_name"
                required
                placeholder="Your Full Name *"
                className="bg-black/20 border border-white/10 p-4 rounded-lg text-sm w-full placeholder:text-white/30 outline-none focus:border-[#8b8c3c] focus:bg-white/10 transition-all font-light"
              />
              <input
                type="tel"
                name="user_phone"
                required
                placeholder="Phone Number *"
                className="bg-black/20 border border-white/10 p-4 rounded-lg text-sm w-full placeholder:text-white/30 outline-none focus:border-[#8b8c3c] focus:bg-white/10 transition-all font-light"
              />
            </div>

            <textarea
              name="message"
              placeholder="Leave a message for the couple (optional)"
              rows={3}
              className="bg-black/20 border border-white/10 p-4 rounded-lg text-sm w-full placeholder:text-white/30 outline-none focus:border-[#8b8c3c] focus:bg-white/10 transition-all resize-none mb-10 font-light"
            ></textarea>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-[#2e4558] hover:bg-[#3d5a73] transition-all duration-300 py-5 text-xs uppercase tracking-[0.2em] font-medium rounded-lg text-white shadow-lg pointer-events-auto active:scale-[0.98] flex items-center justify-center gap-2 ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                "Send RSVP"
              )}
            </button>
          </form>
        </motion.div>
      </section>

      <footer
        className="py-10 text-center relative border-t border-[#8b8c3c]/20"
        style={styles.bgIvory}
      >
        <div className="max-w-2xl mx-auto px-4 flex flex-col items-center">
          <h2
            className="text-4xl md:text-5xl text-[#2e4558] mb-6"
            style={styles.fontSerif}
          >
            Junior{" "}
            <span className="text-[#8b8c3c] italic text-3xl md:text-4xl mx-2">
              &
            </span>{" "}
            Rita
          </h2>

          <div
            className="flex items-center justify-center gap- text-[#8b8c3c] text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2"
            style={styles.fontSerif}
          >
            <span>15</span>
            <span className="w-1 h-1 rounded-full bg-[#2e4558]/30"></span>
            <span>08</span>
            <span className="w-1 h-1 rounded-full bg-[#2e4558]/30"></span>
            <span>2026</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-stone-500 text-xs font-light tracking-wide mb-2">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-[#8b8c3c] fill-[#8b8c3c]" />
            <span>for our special day</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 my-8 w-full border-t border-[#8b8c3c]/20 pt-8">
            <div className="text-center md:text-right flex flex-col items-center md:items-end gap-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8b8c3c] font-medium flex items-center gap-2">
                <MessageCircle className="w-3 h-3" /> WhatsApp
              </span>
              <a
                href="https://wa.me/263776978158"
                target="_blank"
                rel="noreferrer"
                className="text-stone-600 hover:text-[#2e4558] transition-colors text-sm"
                style={styles.fontSerif}
              >
                0776 978 158
              </a>
            </div>

            <div className="hidden md:block w-px h-8 bg-[#8b8c3c]/20" />

            <div className="text-center md:text-left flex flex-col items-center md:items-start gap-1">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8b8c3c] font-medium flex items-center gap-2">
                <Phone className="w-3 h-3" /> Calls
              </span>
              <a
                href="tel:+263779449218"
                className="text-stone-600 hover:text-[#2e4558] transition-colors text-sm"
                style={styles.fontSerif}
              >
                0779 449 218
              </a>
            </div>
          </div>

          <p className="text-[10px] tracking-widest text-[#2e4558]/40 uppercase mt-2">
            #JuniorAndRitaSayIDo
          </p>
        </div>
      </footer>
    </div>
  );
}
