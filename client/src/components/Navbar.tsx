import { Link, useLocation } from "wouter";
import { Menu, X, Bot, ArrowUpLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

const links = [
  { href: "/", label: "الرئيسيّة" },
  { href: "/#about", label: "عن أولون" },
  { href: "/#services", label: "خدمات" },
  { href: "/#works", label: "أعمال" },
  { href: "/contact", label: "تواصل" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      dir="rtl"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight" data-testid="link-logo">
          <Bot className="w-6 h-6 text-primary" aria-hidden="true" />
          <span className="text-gradient-primary">أولـون</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-wrap items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-testid={`link-nav-${link.label}`}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location === link.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#" 
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            data-testid="link-profile"
          >
            الملف التعريفي
            <ArrowUpLeft className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          data-testid="button-mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border/50 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="#"
                className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                الملف التعريفي ↖
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
