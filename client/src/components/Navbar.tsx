import { useState } from "react";
import { Link, useLocation } from "wouter";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import MobileMenu from "./MobileMenu";
import { navLinks, homeNavLinks } from "@/lib/constants";
import { useSmoothScroll, handleSmoothScrollClick } from "@/hooks/use-smooth-scroll";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { scrollToSection } = useSmoothScroll();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isHomePage = location === "/";

  return (
    <>
      {/* Preload critical resources */}
      <link rel="preload" href="/assets/images/buildings/download.webp" as="image" />
      <link rel="dns-prefetch" href="https://design.missionmb.com" />
      
      <header className="bg-primary/95 backdrop-blur-sm sticky top-0 z-50 shadow-lg" role="banner">
        <nav className="container mx-auto px-4" role="navigation" aria-label="Main navigation">
          <div className="flex justify-between items-center py-2 md:py-2">
          {/* Logo area */}
          <div className="flex items-center">
            <Link href="/">
              <div className="font-heading font-bold text-white cursor-pointer text-sm">
                <Logo />
              </div>
            </Link>
          </div>

          {/* Enhanced Mobile hamburger menu button */}
          <button
            className="md:hidden text-white focus:outline-none z-50 relative w-10 h-10 flex flex-col justify-center items-center touch-manipulation tap-highlight-none btn-mobile"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
            type="button"
          >
            <motion.div
              className="w-6 h-0.5 bg-white rounded-full"
              animate={{
                rotate: isMobileMenuOpen ? 45 : 0,
                y: isMobileMenuOpen ? 6 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="w-6 h-0.5 bg-white rounded-full my-1"
              animate={{
                opacity: isMobileMenuOpen ? 0 : 1,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="w-6 h-0.5 bg-white rounded-full"
              animate={{
                rotate: isMobileMenuOpen ? -45 : 0,
                y: isMobileMenuOpen ? -6 : 0,
              }}
              transition={{ duration: 0.3 }}
            />
          </button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              link.external ? (
                <a 
                  key={link.href} 
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium py-1 text-sm transition-colors cursor-pointer text-white hover:text-accent-foreground"
                >
                  {link.label}
                </a>
              ) : (
                <Link key={link.href} href={link.href}>
                  <div
                    className={`font-medium py-1 text-sm transition-colors cursor-pointer ${
                      location === link.href
                        ? "text-accent"
                        : "text-white hover:text-accent-foreground"
                    }`}
                    onClick={() => {
                      if (link.href === "/") {
                        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                      }
                    }}
                  >
                    {link.label}
                  </div>
                </Link>
              )
            ))}


          </nav>

          {/* Desktop CTA - Compact */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="hidden lg:block text-white text-sm">
              <a href="tel:+13219775059" className="hover:text-accent transition-colors">
                (321) 977-5059
              </a>
            </div>
            <a 
              href="https://design.missionmb.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-white">
                3D Designer
              </Button>
            </a>
          </div>
        </div>

        {/* Mobile navigation */}
          <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        </nav>
      </header>
    </>
  );
};

export default Navbar;