import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { id: "about", label: "About" },
  { id: "facilities", label: "Facilities" },
  { id: "programs", label: "Programs" },
  { id: "gallery", label: "Gallery" },
  { id: "booking", label: "Book" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#F9F6F0]/85 backdrop-blur-xl border-b border-black/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between py-5">
        <button
          data-testid="brand-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-baseline gap-2 group"
        >
          <span className="font-display text-3xl tracking-tight text-basa-text">BASA</span>
          <span className="basa-overline hidden sm:inline">Retreat & Training</span>
        </button>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV.map((n) => (
            <button
              key={n.id}
              data-testid={`nav-${n.id}`}
              onClick={() => scrollTo(n.id)}
              className="text-sm font-medium text-basa-text2 hover:text-basa-accent transition-colors"
            >
              {n.label}
            </button>
          ))}
          <button
            data-testid="header-cta-book"
            onClick={() => scrollTo("booking")}
            className="bg-basa-accent text-basa-bg px-6 py-3 hover:bg-basa-accentHover transition-colors text-sm font-semibold tracking-wide"
          >
            Reserve a Stay
          </button>
        </nav>

        <button
          data-testid="mobile-menu-toggle"
          className="lg:hidden text-basa-text"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-[#F9F6F0] border-t border-basa-border">
          <div className="px-6 py-6 flex flex-col gap-5">
            {NAV.map((n) => (
              <button
                key={n.id}
                data-testid={`mobile-nav-${n.id}`}
                onClick={() => scrollTo(n.id)}
                className="text-left text-lg font-display text-basa-text"
              >
                {n.label}
              </button>
            ))}
            <button
              data-testid="mobile-cta-book"
              onClick={() => scrollTo("booking")}
              className="bg-basa-accent text-basa-bg px-6 py-3 text-sm font-semibold tracking-wide mt-2"
            >
              Reserve a Stay
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
