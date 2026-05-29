import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";
import { BedDouble, Building2, UtensilsCrossed, Snowflake, Presentation, Users } from "lucide-react";

const FEATURES = [
  {
    id: "conference",
    label: "Conference Hall",
    desc: "Centralised A/C hall for talks, training and team workshops.",
    icon: Presentation,
    img: IMAGES.conferenceHall,
    span: "lg:col-span-7 lg:row-span-2",
    h: "h-[420px] lg:h-full",
  },
  {
    id: "boarding",
    label: "40-Bed Boarding",
    desc: "Well-furnished, A/C boarding for groups of up to 40.",
    icon: BedDouble,
    img: IMAGES.boardingRoom,
    span: "lg:col-span-5",
    h: "h-[260px]",
  },
  {
    id: "dining",
    label: "Dining Hall",
    desc: "Warm communal dining with custom meal plans.",
    icon: UtensilsCrossed,
    img: IMAGES.diningArea,
    span: "lg:col-span-5",
    h: "h-[260px]",
  },
];

const QUICK = [
  { icon: Building2, label: "Three-storied building" },
  { icon: Snowflake, label: "Fully air-conditioned" },
  { icon: Users, label: "40-seat retreat hall" },
  { icon: BedDouble, label: "40-bed boarding" },
  { icon: Presentation, label: "Conference & training" },
  { icon: UtensilsCrossed, label: "On-site dining" },
];

export default function Facilities() {
  return (
    <section
      id="facilities"
      data-testid="facilities-section"
      className="relative py-24 md:py-32 bg-basa-bg2"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="max-w-2xl mb-14">
          <p className="basa-overline mb-5">Facilities</p>
          <h2
            data-testid="facilities-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-basa-text leading-[1.05] tracking-tight font-medium"
          >
            Spaces designed for
            <br />
            <span className="italic">focus, comfort and ease.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.article
                key={f.id}
                data-testid={`facility-card-${f.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                className={`relative overflow-hidden group ${f.span} ${f.h}`}
              >
                <img
                  src={f.img}
                  alt={f.label}
                  className="zoom-img absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C3325]/85 via-[#1C3325]/20 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-6 md:p-8 text-[#F9F6F0]">
                  <Icon size={26} strokeWidth={1.5} className="mb-3 text-[#E8D9C9]" />
                  <h3 className="font-display text-2xl md:text-3xl leading-tight">
                    {f.label}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-[#EAE7E0]/90 max-w-md">
                    {f.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 border-t border-basa-border pt-12">
          {QUICK.map((q, i) => {
            const Icon = q.icon;
            return (
              <div key={i} data-testid={`facility-quick-${i}`} className="flex items-start gap-3">
                <Icon size={20} strokeWidth={1.5} className="text-basa-accent mt-1" />
                <span className="text-sm md:text-base text-basa-text2 leading-snug">{q.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
