export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#1C3325] text-[#EAE7E0]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-display text-4xl md:text-5xl text-[#F9F6F0] leading-tight">
            BASA
          </p>
          <p className="basa-overline mt-3 text-[#E8D9C9]">Retreat &amp; Training Centre</p>
          <p className="mt-6 text-[#EAE7E0]/80 max-w-sm leading-relaxed">
            A quiet, fully air-conditioned three-storied retreat and development centre
            for families, teams and training groups.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="basa-overline mb-4 text-[#E8D9C9]">Explore</p>
          <ul className="space-y-2 text-[#EAE7E0]/85">
            <li><a href="#about" className="hover:text-[#F9F6F0]">About</a></li>
            <li><a href="#facilities" className="hover:text-[#F9F6F0]">Facilities</a></li>
            <li><a href="#programs" className="hover:text-[#F9F6F0]">Programs</a></li>
            <li><a href="#gallery" className="hover:text-[#F9F6F0]">Gallery</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="basa-overline mb-4 text-[#E8D9C9]">Get in Touch</p>
          <ul className="space-y-2 text-[#EAE7E0]/85">
            <li>hello@basa.center</li>
            <li>+91 00000 00000</li>
            <li>
              <a href="#booking" className="underline underline-offset-4 hover:text-[#F9F6F0]">
                Plan your retreat →
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-[#EAE7E0]/60">
          <p>© {new Date().getFullYear()} BASA Retreat &amp; Training Centre. All rights reserved.</p>
          <p>Crafted with calm.</p>
        </div>
      </div>
    </footer>
  );
}
