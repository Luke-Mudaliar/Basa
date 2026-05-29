import { motion } from "framer-motion";

const PROGRAMS = [
  {
    no: "01",
    title: "Corporate Retreats",
    desc: "Multi-day offsites with conference hall access, breakout spaces and full boarding for up to 40.",
  },
  {
    no: "02",
    title: "Training & Workshops",
    desc: "Residential training with A/C halls, AV-ready conference rooms and dining tailored to your schedule.",
  },
  {
    no: "03",
    title: "Family Gatherings",
    desc: "Weekend reunions, celebrations and milestone events with the comfort of home and the calm of nature.",
  },
  {
    no: "04",
    title: "Personal & Group Retreats",
    desc: "Quiet stays for reflection, practice or guided programs, designed for individuals and small groups.",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      data-testid="programs-section"
      className="relative py-24 md:py-32 bg-basa-bg2"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-2xl mb-12">
          <p className="basa-overline mb-5">Programs &amp; Use Cases</p>
          <h2 className="font-display text-4xl md:text-5xl text-basa-text leading-[1.05] tracking-tight font-medium">
            However you want
            <br />
            <span className="italic">to gather.</span>
          </h2>
        </div>

        <div className="divide-y divide-basa-border border-t border-b border-basa-border">
          {PROGRAMS.map((p, i) => (
            <motion.div
              key={i}
              data-testid={`program-row-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="grid grid-cols-12 gap-6 py-8 md:py-10 group hover:bg-basa-bg/50 transition-colors px-2 md:px-4"
            >
              <div className="col-span-2 md:col-span-1">
                <span className="font-display text-xl text-basa-secondary">{p.no}</span>
              </div>
              <div className="col-span-10 md:col-span-5">
                <h3 className="font-display text-2xl md:text-3xl text-basa-text leading-tight group-hover:translate-x-2 transition-transform">
                  {p.title}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-6">
                <p className="text-base md:text-lg text-basa-text2 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
