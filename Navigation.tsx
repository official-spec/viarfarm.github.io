import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Beef & Pork" },
    { href: "/about", label: "About Us" },
    { href: "/animals", label: "Our Animals" },
    { href: "/cuts", label: "Cuts Guide" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <img
                src="/images/viar-farms-logo.jpg"
                alt="Viar Farms Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col hidden sm:flex">
              <span className="font-body text-xl font-bold leading-none text-foreground">
                VIAR FARMS
              </span>
              <span className="font-body text-xs text-muted-foreground tracking-wider">
                Virginia • Est. 1947
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-body text-base font-semibold tracking-wide transition-colors duration-300 relative group ${
                  location === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                    location === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
            <a href="/contact" className="inline-block">
              <Button
                size="lg"
                className="font-body text-base font-semibold tracking-wider"
              >
                Contact to Order
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-body text-xl font-semibold tracking-wide block py-2 transition-colors duration-300 ${
                  location === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="/contact" className="inline-block w-full">
              <Button
                size="lg"
                className="font-body text-base font-semibold tracking-wider w-full mt-2"
              >
                Contact to Order
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
