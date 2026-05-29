import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 bg-basa-bg border-t border-basa-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="basa-overline mb-5">Contact</p>
          <h2 className="font-display text-4xl md:text-5xl text-basa-text leading-[1.05] tracking-tight font-medium">
            Come and visit,
            <br />
            <span className="italic">or write to us.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg text-basa-text2 max-w-md">
            We&apos;d love to host you. Drop us a note, give us a call, or schedule a
            visit to walk through the centre before your retreat.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div data-testid="contact-address" className="flex gap-4">
            <MapPin size={22} strokeWidth={1.5} className="text-basa-accent mt-1 shrink-0" />
            <div>
              <p className="basa-overline mb-2">Address</p>
              <p className="text-basa-text2 leading-relaxed">
                BASA Retreat &amp; Training Centre
                <br />
                Three-Storied Block, Main Road
                <br />
                India
              </p>
            </div>
          </div>
          <div data-testid="contact-phone" className="flex gap-4">
            <Phone size={22} strokeWidth={1.5} className="text-basa-accent mt-1 shrink-0" />
            <div>
              <p className="basa-overline mb-2">Phone</p>
              <a href="tel:+910000000000" className="text-basa-text2 hover:text-basa-accent">
                +91 00000 00000
              </a>
            </div>
          </div>
          <div data-testid="contact-email" className="flex gap-4">
            <Mail size={22} strokeWidth={1.5} className="text-basa-accent mt-1 shrink-0" />
            <div>
              <p className="basa-overline mb-2">Email</p>
              <a href="mailto:hello@basa.center" className="text-basa-text2 hover:text-basa-accent">
                hello@basa.center
              </a>
            </div>
          </div>
          <div data-testid="contact-hours" className="flex gap-4">
            <Clock size={22} strokeWidth={1.5} className="text-basa-accent mt-1 shrink-0" />
            <div>
              <p className="basa-overline mb-2">Visit Hours</p>
              <p className="text-basa-text2 leading-relaxed">
                Mon – Sat &middot; 9:00 to 18:00
                <br />
                Sunday by appointment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
