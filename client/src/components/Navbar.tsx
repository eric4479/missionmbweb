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
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4 min-h-[64px]">
          {/* Logo area */}
          <div className="flex items-center space-x-2">
            <Link href="/">
              <div className="font-heading font-bold text-white cursor-pointer">
                <Logo />
              </div>
            </Link>
          </div>

          {/* Animated Mobile hamburger menu button */}
          <button
            className="md:hidden text-white focus:outline-none z-50 relative w-10 h-10 flex flex-col justify-center items-center touch-manipulation"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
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
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <div
                  className={`font-medium py-2 transition-colors cursor-pointer ${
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
            ))}
            
            {/* Smooth scroll dropdown for homepage sections */}
            {isHomePage && (
              <DropdownMenu>
                <DropdownMenuTrigger className="font-medium py-2 text-white hover:text-accent-foreground transition-colors cursor-pointer flex items-center">
                  Sections <ChevronDown className="ml-1 h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white border shadow-lg">
                  {homeNavLinks.map((link) => (
                    <DropdownMenuItem
                      key={link.href}
                      className="cursor-pointer hover:bg-neutral-100"
                      onClick={() => scrollToSection(link.href.substring(1))}
                    >
                      {link.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <div className="hidden lg:flex items-center space-x-4 text-white text-sm">
              <span>(321) 977-5059</span>
              <span>•</span>
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                3D Designer
              </a>
            </div>
            <a href="/contact#contact">
              <Button variant="default" className="bg-accent hover:bg-accent/90 text-white">
                Quote
              </Button>
            </a>
          </div>
        </div>

        {/* Mobile navigation */}
        <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      </div>
    </header>
  );
};

export default Navbar;