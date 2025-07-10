import { useState } from "react";
import { Link, useLocation } from "wouter";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";
import MobileMenu from "./MobileMenu";
import { navLinks } from "@/lib/constants";
import { Menu } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo area */}
          <div className="flex items-center space-x-2">
            <Link href="/">
              <div className="font-heading font-bold text-white cursor-pointer">
                <Logo />
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <Menu size={24} />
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