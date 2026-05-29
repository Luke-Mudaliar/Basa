import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";

const STATS = [
  { value: "3", label: "Storied Building" },
  { value: "40", label: "Bed Boarding" },
  { value: "40", label: "Seat Retreat Hall" },
  { value: "100%", label: "Air Conditioned" },
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative py-24 md:py-32 bg-basa-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
          className="lg:col-span-6 order-2 lg:order-1"
        >
          <p className="basa-overline mb-6" data-testid="about-overline">
            About BASA
          </p>
          <h2
            data-testid="about-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-basa-text leading-[1.05] tracking-tight font-medium"
          >
            A quiet, considered place
            <br />
            <span className="italic">for growth and gathering.</span>
          </h2>
          <p className="mt-8 text-base md:text-lg text-basa-text2 leading-relaxed">
            BASA is a three-storied retreat and training center, thoughtfully designed for
            families, teams, and groups who need a place to step away, reflect and build
            together. Every floor — from boarding suites to the conference hall — is fully
            air-conditioned and crafted for calm focus.
          </p>
          <p className="mt-5 text-base md:text-lg text-basa-text2 leading-relaxed">
            Whether you&apos;re hosting a corporate offsite, a family reunion, a training
            program or a personal retreat, BASA gives you the space, comfort and quiet to
            do meaningful work.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 mt-12 border-t border-basa-border pt-10">
            {STATS.map((s, i) => (
              <div key={i} data-testid={`about-stat-${i}`}>
                <p className="font-display text-4xl md:text-5xl text-basa-accent">
                  {s.value}
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-basa-muted mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="lg:col-span-6 order-1 lg:order-2 relative"
        >
          <div className="relative overflow-hidden group">
            <img
              src={IMAGES.buildingAlt}
              alt="BASA three-story building amidst trees"
              className="zoom-img w-full h-[420px] md:h-[560px] object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-basa-bg2 px-6 py-5 max-w-xs hidden md:block">
            <p className="basa-overline">Centrally A/C</p>
            <p className="font-display text-2xl text-basa-text mt-2 leading-tight">
              Comfort on every floor.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
