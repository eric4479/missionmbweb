import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/constants";
import { AnimatePresence, motion } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [location] = useLocation();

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
            <a href="/contact#contact">
              <Button
                className="bg-accent hover:bg-accent/90 text-white font-medium w-full mt-2"
                onClick={onClose}
              >
                Quote
              </Button>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;