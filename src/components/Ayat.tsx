import { motion } from "motion/react";
import { Heart } from "lucide-react";

export default function Ayat() {
  return (
    <section className="relative w-full py-24 px-6 md:px-12 bg-transparent flex justify-center items-center overflow-hidden">
      <div className="luxury-premium-card w-full max-w-3xl p-10 md:p-16 text-center relative space-y-10">
        
        {/* Subtle top divider icon */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center items-center gap-3 text-champagne-gold mb-2"
        >
          <div className="h-[1px] w-12 bg-champagne-gold/45" />
          <Heart className="w-4 h-4 text-[#7A1F36] fill-current" />
          <div className="h-[1px] w-12 bg-champagne-gold/45" />
        </motion.div>

        <div className="space-y-8">
          {/* 1. Judul "QS. Ar-Rum Ayat 21" - Fades Up first */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-serif text-sm md:text-base uppercase tracking-[0.3em] text-[#7A1F36] font-bold block"
          >
            QS. Ar-Rum Ayat 21
          </motion.h2>

          {/* 2. Entire translation text - Fades In + Slides Up + Removes Blur simultaneously */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant italic text-lg md:text-2xl text-[#5c101d] text-center leading-[1.95] max-w-2xl mx-auto px-2 md:px-6 select-none"
          >
            “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir.”
          </motion.p>
        </div>

      </div>
    </section>
  );
}

