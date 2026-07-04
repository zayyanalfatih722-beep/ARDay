import { motion } from "motion/react";
import { Instagram, Sparkles } from "lucide-react";

const DiagonalFloralTL = () => (
  <svg className="corner-floral-tl text-dusty-rose/30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75">
    {/* Fine organic lines for the flower branches */}
    <path d="M0,0 Q30,8 42,38 T15,75" strokeLinecap="round" />
    <path d="M0,0 Q8,30 38,42 T75,15" strokeLinecap="round" />
    {/* Delicate pink petals with mauve undertone */}
    <circle cx="38" cy="38" r="5" fill="#D9B7C5" className="opacity-45" />
    <circle cx="32" cy="39" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="44" cy="37" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="39" cy="44" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="37" cy="32" r="3.5" fill="#F5E7EC" className="opacity-55" />
    {/* Minimal gold center/sparkle points */}
    <circle cx="46" cy="46" r="1.2" fill="#D8B98C" />
    <circle cx="18" cy="28" r="0.8" fill="#D8B98C" />
    <circle cx="28" cy="18" r="0.8" fill="#D8B98C" />
  </svg>
);

const DiagonalFloralBR = () => (
  <svg className="corner-floral-br text-dusty-rose/30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.75">
    <path d="M100,100 Q70,92 58,62 T85,25" strokeLinecap="round" />
    <path d="M100,100 Q92,70 62,58 T25,85" strokeLinecap="round" />
    <circle cx="62" cy="62" r="5" fill="#D9B7C5" className="opacity-45" />
    <circle cx="68" cy="61" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="56" cy="63" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="61" cy="56" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="63" cy="68" r="3.5" fill="#F5E7EC" className="opacity-55" />
    <circle cx="54" cy="54" r="1.2" fill="#D8B98C" />
    <circle cx="82" cy="72" r="0.8" fill="#D8B98C" />
    <circle cx="72" cy="82" r="0.8" fill="#D8B98C" />
  </svg>
);

const MonogramEmblem = () => (
  <div className="relative flex justify-center items-center py-1 mt-1 z-10 shrink-0">
    {/* Golden Soft Glow Effect */}
    <div className="absolute w-12 h-12 rounded-full bg-champagne-gold/15 blur-md animate-pulse pointer-events-none" />
    
    {/* 30-40 seconds slow rotation */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 relative z-10 flex items-center justify-center text-champagne-gold/80"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_3px_rgba(216,185,140,0.3)]">
        {/* Thin elegant gold circle */}
        <circle cx="50" cy="50" r="42" fill="none" stroke="#D8B98C" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="50" cy="50" r="45" fill="none" stroke="#D8B98C" strokeWidth="0.5" />
        
        {/* Delicate organic/floral leaf details inside/crossing the ring */}
        <path d="M50,5 C48,12 50,15 50,15 C50,15 52,12 50,5" fill="#D8B98C" />
        <path d="M50,95 C48,88 50,85 50,85 C50,85 52,88 50,95" fill="#D8B98C" />
        
        {/* Fine visual ornaments on sides */}
        <circle cx="10" cy="50" r="1.5" fill="#D8B98C" />
        <circle cx="90" cy="50" r="1.5" fill="#D8B98C" />
        
        {/* Little decorative organic branch curves */}
        <path d="M25,50 Q35,32 50,32" stroke="#D8B98C" strokeWidth="0.5" strokeDasharray="1 1" fill="none" opacity="0.5" />
        <path d="M75,50 Q65,68 50,68" stroke="#D8B98C" strokeWidth="0.5" strokeDasharray="1 1" fill="none" opacity="0.5" />
      </svg>
    </motion.div>
    
    {/* Monogram Text inside - remains static for maximum luxury readability */}
    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
      <span className="font-serif text-xs font-bold tracking-[0.15em] text-[#D8B98C] translate-y-[-0.5px]">
        A & R
      </span>
    </div>
  </div>
);

const GoldLineBelow = () => (
  <div className="flex justify-center items-center gap-2 py-2">
    <span className="h-[0.5px] w-16 bg-gradient-to-r from-transparent via-champagne-gold/45 to-transparent" />
    <span className="w-1.5 h-1.5 rounded-full border border-champagne-gold/55 rotate-45 flex items-center justify-center">
      <span className="w-0.5 h-0.5 rounded-full bg-champagne-gold/80" />
    </span>
    <span className="h-[0.5px] w-16 bg-gradient-to-l from-transparent via-champagne-gold/45 to-transparent" />
  </div>
);

export default function Mempelai() {
  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-transparent flex flex-col items-center overflow-hidden">
      {/* Header */}
      <div className="text-center max-w-lg mb-16 space-y-3 relative z-10">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-burgundy font-semibold block">
          MEMPELAI WANITA &amp; PRIA
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-royal-maroon font-bold tracking-wide">
          Pasangan Mempelai
        </h2>
        <div className="flex justify-center items-center gap-2">
          <div className="h-[1px] w-8 bg-champagne-gold" />
          <Sparkles className="w-4 h-4 text-champagne-gold" />
          <div className="h-[1px] w-8 bg-champagne-gold" />
        </div>
        <p className="font-serif text-sm italic text-deep-taupe/70 leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami:
        </p>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl w-full relative z-10">
        
        {/* Bride Card (⭐⭐⭐⭐⭐ Luxury) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mempelai-exclusive-card flex flex-col items-center text-center space-y-5 p-6 md:p-8 pt-9 md:pt-11 relative overflow-hidden"
        >
          {/* Subtle floral accents on diagonal corners only */}
          <DiagonalFloralTL />
          <DiagonalFloralBR />

          {/* Monogram emblem replacing the old line art rose */}
          <MonogramEmblem />

          <div className="space-y-2 relative z-10 w-full">
            {/* Spotlight behind name */}
            <div 
              className="absolute inset-0 -top-6 -bottom-6 left-1/2 -translate-x-1/2 w-48 rounded-full pointer-events-none z-0 opacity-80"
              style={{
                background: "radial-gradient(circle, rgba(216, 184, 123, 0.25) 0%, transparent 70%)"
              }}
            />

            <h3 className="font-serif text-[6.8vw] xs:text-[7.1vw] sm:text-3xl md:text-4xl lg:text-[2.8rem] font-bold tracking-[0.06em] leading-tight py-2 px-5 uppercase relative z-10 luxury-mempelai-glitter-maroon whitespace-nowrap overflow-visible">
              Asri Mauliyana
            </h3>

            {/* Premium Decorative Line Below Name */}
            <GoldLineBelow />

            <p className="font-sans text-xs uppercase tracking-[0.25em] text-burgundy font-bold pt-1">
              Mempelai Wanita
            </p>
          </div>

          <div className="space-y-1.5 relative z-10">
            <p className="text-[10px] text-deep-taupe/70 uppercase tracking-widest font-bold">Putri Tercinta Dari</p>
            <p className="font-serif text-lg text-royal-maroon font-bold tracking-wide">Bapak Muhammad Rizal</p>
            <p className="text-xs text-deep-taupe/60 italic font-medium">dan</p>
            <p className="font-serif text-lg text-royal-maroon font-bold tracking-wide">Ibu Asnidar</p>
          </div>

          <a
            href="https://instagram.com/asrimlyna_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-maroon/5 border border-royal-maroon/15 text-royal-maroon text-xs tracking-wider font-mono hover:bg-royal-maroon hover:text-pearl-white transition-all duration-300 relative z-10"
          >
            <Instagram className="w-4 h-4 text-champagne-gold" />
            @asrimlyna_
          </a>
        </motion.div>

        {/* Groom Card (⭐⭐⭐⭐⭐ Luxury) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mempelai-exclusive-card flex flex-col items-center text-center space-y-5 p-6 md:p-8 pt-9 md:pt-11 relative overflow-hidden"
        >
          {/* Subtle floral accents on diagonal corners only */}
          <DiagonalFloralTL />
          <DiagonalFloralBR />

          {/* Monogram emblem replacing the old line art rose */}
          <MonogramEmblem />

          <div className="space-y-2 relative z-10 w-full">
            {/* Spotlight behind name */}
            <div 
              className="absolute inset-0 -top-6 -bottom-6 left-1/2 -translate-x-1/2 w-48 rounded-full pointer-events-none z-0 opacity-80"
              style={{
                background: "radial-gradient(circle, rgba(216, 184, 123, 0.25) 0%, transparent 70%)"
              }}
            />

            <h3 className="font-serif text-[6.8vw] xs:text-[7.1vw] sm:text-3xl md:text-4xl lg:text-[2.8rem] font-bold tracking-[0.06em] leading-tight py-2 px-5 uppercase relative z-10 luxury-mempelai-glitter-maroon whitespace-nowrap overflow-visible">
              Rizki Balia
            </h3>

            {/* Premium Decorative Line Below Name */}
            <GoldLineBelow />

            <p className="font-sans text-xs uppercase tracking-[0.25em] text-burgundy font-bold pt-1">
              Mempelai Pria
            </p>
          </div>

          <div className="space-y-1.5 relative z-10">
            <p className="text-[10px] text-deep-taupe/70 uppercase tracking-widest font-bold">Putra Tercinta Dari</p>
            <p className="font-serif text-lg text-royal-maroon font-bold tracking-wide">Bapak M. Husaini</p>
            <p className="text-xs text-deep-taupe/60 italic font-medium">dan</p>
            <p className="font-serif text-lg text-royal-maroon font-bold tracking-wide">Ibu Umi Salamah</p>
          </div>

          <a
            href="https://instagram.com/rizkybaliaa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-royal-maroon/5 border border-royal-maroon/15 text-royal-maroon text-xs tracking-wider font-mono hover:bg-royal-maroon hover:text-pearl-white transition-all duration-300 relative z-10"
          >
            <Instagram className="w-4 h-4 text-champagne-gold" />
            @rizkybaliaa
          </a>
        </motion.div>

      </div>
    </section>
  );
}
