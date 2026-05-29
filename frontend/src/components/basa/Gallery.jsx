import { motion } from "framer-motion";
import { IMAGES } from "@/lib/images";

const GALLERY = [
  { src: IMAGES.heroExterior, alt: "Exterior view of BASA" },
  { src: IMAGES.conferenceHall, alt: "Conference hall" },
  { src: IMAGES.boardingRoom, alt: "Boarding room" },
  { src: IMAGES.diningArea, alt: "Dining area" },
  { src: IMAGES.teamRetreat1, alt: "Team retreat outdoors" },
  { src: IMAGES.teamRetreat2, alt: "Group photo outdoors" },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative py-24 md:py-32 bg-basa-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="basa-overline mb-5">Gallery</p>
            <h2 className="font-display text-4xl md:text-5xl text-basa-text leading-[1.05] tracking-tight font-medium">
              A glimpse of <span className="italic">BASA.</span>
            </h2>
          </div>
          <p className="text-basa-text2 max-w-md text-base md:text-lg">
            Calm corridors, warm dining tables, panoramic conference rooms and quiet
            corners — see the space before you arrive.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY.map((g, i) => (
            <motion.div
              key={i}
              data-testid={`gallery-item-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`relative overflow-hidden group ${
                i === 0 ? "col-span-2 row-span-2 h-[400px] md:h-[560px]" : "h-[200px] md:h-[270px]"
              }`}
            >
              <img
                src={g.src}
                alt={g.alt}
                className="zoom-img absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#1C3325]/0 group-hover:bg-[#1C3325]/20 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
