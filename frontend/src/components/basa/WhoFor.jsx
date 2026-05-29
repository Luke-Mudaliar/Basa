import { motion } from "framer-motion";
import { Users2, Briefcase, GraduationCap, Heart } from "lucide-react";

const ITEMS = [
  {
    icon: Briefcase,
    title: "Corporate Teams",
    desc: "Offsites, leadership huddles and quarterly planning in a quiet, focused environment.",
  },
  {
    icon: Users2,
    title: "Families",
    desc: "Reunions, celebrations and getaways for extended families looking to slow down together.",
  },
  {
    icon: GraduationCap,
    title: "Training Groups",
    desc: "Workshops, certification programs and intensive learning with full residential support.",
  },
  {
    icon: Heart,
    title: "Individuals & Retreats",
    desc: "Personal retreats, sabbaticals and small-group practice in a restorative setting.",
  },
];

export default function WhoFor() {
  return (
    <section
      id="who"
      data-testid="who-section"
      className="relative py-24 md:py-32 bg-basa-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14 items-end">
          <div>
            <p className="basa-overline mb-5">Who it&apos;s for</p>
            <h2 className="font-display text-4xl md:text-5xl text-basa-text leading-[1.05] tracking-tight font-medium">
              Built for every kind
              <br />
              <span className="italic">of gathering.</span>
            </h2>
          </div>
          <p className="text-base md:text-lg text-basa-text2 leading-relaxed max-w-lg">
            From a board meeting to a family reunion, BASA adapts to your purpose with
            the space, comfort and care your group needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-basa-border border border-basa-border">
          {ITEMS.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={i}
                data-testid={`who-card-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-basa-bg p-8 md:p-10 flex flex-col gap-5 group hover:bg-basa-bg2 transition-colors"
              >
                <Icon size={32} strokeWidth={1.5} className="text-basa-accent" />
                <h3 className="font-display text-2xl md:text-3xl text-basa-text leading-tight">
                  {it.title}
                </h3>
                <p className="text-sm md:text-base text-basa-text2 leading-relaxed">
                  {it.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
