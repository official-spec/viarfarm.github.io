import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#3A2F2F] text-[#F5F1E8] relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/images/barn-rustic-texture.png')] bg-repeat opacity-20" />
      </div>

      <div className="container relative z-10">
        {/* Main footer content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#8B3A3A] rounded-sm flex items-center justify-center">
                <span className="text-[#F5F1E8] font-display text-2xl">VF</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl leading-none">
                  Viar Farms
                </span>
                <span className="font-accent text-xs text-[#D4A574] tracking-wider">
                  EST. VIRGINIA
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-[#D4C4A8] leading-relaxed">
              Family-owned cattle farm providing premium grass-fed beef to the Manassas and Nokesville communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl mb-4 text-[#D4A574]">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Our Beef" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[#D4C4A8] hover:text-[#D4A574] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-xl mb-4 text-[#D4A574]">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D4A574] mt-1 flex-shrink-0" />
                <span className="font-body text-sm text-[#D4C4A8]">
                  Manassas & Nokesville<br />Virginia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#D4A574] flex-shrink-0" />
                <span className="font-accent text-sm text-[#D4C4A8]">
                  (703) 895-5092
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#D4A574] flex-shrink-0" />
                <span className="font-accent text-sm text-[#D4C4A8]">
                  ViarFarmsLLC@gmail.com
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-display text-xl mb-4 text-[#D4A574]">Farm Hours</h3>
            <div className="space-y-2 font-body text-sm text-[#D4C4A8]">
              <div className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="font-accent">8am - 6pm</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-accent">9am - 4pm</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-accent">Closed</span>
              </div>
              <p className="text-xs text-[#7A8B6F] mt-4 italic">
                *By appointment for large orders
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#6B4423] py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-accent text-sm text-[#D4C4A8]">
              © {new Date().getFullYear()} Viar Farms LLC. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="font-body text-sm text-[#D4C4A8] hover:text-[#D4A574] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="font-body text-sm text-[#D4C4A8] hover:text-[#D4A574] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
