import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      data-testid="hero-section"
      className="relative h-[100vh] min-h-[640px] w-full overflow-hidden"
    >
      <img
        src={IMAGES.heroExterior}
        alt="BASA Retreat and Training Center exterior surrounded by nature"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C3325]/85 via-[#1C3325]/35 to-[#1C3325]/10" />

      <div className="relative h-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col justify-end pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          className="max-w-3xl"
        >
          <p className="basa-overline text-[#E8D9C9] mb-6" data-testid="hero-overline">
            A sanctuary for retreats &amp; training
          </p>
          <h1
            data-testid="hero-heading"
            className="font-display text-[2.6rem] sm:text-6xl lg:text-7xl leading-[1.02] text-[#F9F6F0] font-medium tracking-tighter"
          >
            Where teams gather,
            <br />
            families breathe,
            <br />
            <span className="italic text-[#E8D9C9]">and minds grow.</span>
          </h1>
          <p
            data-testid="hero-subheading"
            className="mt-8 text-base md:text-lg text-[#EAE7E0] max-w-xl leading-relaxed"
          >
            A three-storied, fully air-conditioned retreat &amp; development centre with a
            40-seat hall, 40-bed boarding, conference facilities and quiet space for what
            matters most.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              data-testid="hero-cta-primary"
              className="bg-[#5B7B53] text-[#F9F6F0] px-8 py-4 hover:bg-[#476141] transition-colors text-base font-semibold tracking-wide"
            >
              Plan Your Retreat
            </a>
            <a
              href="#facilities"
              data-testid="hero-cta-secondary"
              className="border border-[#F9F6F0]/70 text-[#F9F6F0] px-8 py-4 hover:bg-[#F9F6F0] hover:text-[#1C3325] transition-colors text-base font-semibold tracking-wide"
            >
              Explore Facilities
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="hidden md:flex absolute bottom-10 right-12 items-center gap-3 text-[#EAE7E0]"
        >
          <span className="basa-overline text-[#EAE7E0]">Scroll</span>
          <ArrowDown size={18} className="animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
