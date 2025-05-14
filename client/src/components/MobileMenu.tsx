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
              <Link key={link.href} href={link.href}>
                <div
                  className={`font-medium py-2 px-3 rounded cursor-pointer ${
                    location === link.href
                      ? "bg-primary-700 text-accent"
                      : "text-white hover:bg-primary-700"
                  }`}
                  onClick={onClose}
                >
                  {link.label}
                </div>
              </Link>
            ))}
            <Link href="/contact">
              <Button
                className="bg-accent hover:bg-accent/90 text-white font-medium w-full mt-2"
                onClick={onClose}
              >
                Get a Quote
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
