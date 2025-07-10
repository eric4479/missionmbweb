import React from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { navLinks, homeNavLinks } from "@/lib/constants";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { AnimatePresence, motion } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [location] = useLocation();
  const { scrollToSection } = useSmoothScroll();
  const isHomePage = location === "/";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden pb-4"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <div
                    className={`block px-3 py-2 rounded-md text-base font-medium transition-colors cursor-pointer ${
                      location === link.href
                        ? "text-accent bg-primary-darker"
                        : "text-white hover:text-accent-foreground hover:bg-primary-darker"
                    }`}
                    onClick={() => {
                      onClose();
                      if (link.href === "/") {
                        setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
                      }
                    }}
                  >
                    {link.label}
                  </div>
                </Link>
              </li>
            ))}

            {/* Smooth scroll sections for homepage */}
            {isHomePage && (
              <div className="border-t border-primary-darker pt-3 mt-3">
                <p className="text-white text-sm font-medium mb-2 px-3">Page Sections</p>
                {homeNavLinks.map((link) => (
                  <button
                    key={link.href}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:text-accent-foreground hover:bg-primary-darker transition-colors"
                    onClick={() => {
                      scrollToSection(link.href.substring(1));
                      onClose();
                    }}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-white"
                  onClick={onClose}
                >
                  Try 3D Designer
                </Button>
              </a>
              <a href="/contact#contact">
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-white"
                  onClick={onClose}
                >
                  Get Quote
                </Button>
              </a>
              <div className="text-center text-white text-sm pt-2">
                <p>(321) 977-5059</p>
                <p>info@missionmb.com</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;