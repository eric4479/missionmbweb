import { Link, useLocation } from "wouter";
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

  const menuVariants = {
    closed: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.3,
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    closed: {
      x: -20,
      opacity: 0
    },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="md:hidden overflow-hidden pb-6 bg-primary border-t border-primary-darker/30"
        >
          <motion.div className="flex flex-col space-y-1 pt-4">
            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href={link.href}>
                  <div
                    className={`block px-4 py-4 rounded-lg text-base font-medium transition-all duration-300 cursor-pointer touch-manipulation ${
                      location === link.href
                        ? "text-accent bg-primary-darker/50 border-l-4 border-accent"
                        : "text-white hover:text-accent-foreground hover:bg-primary-darker/30 active:bg-primary-darker/50"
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
              </motion.div>
            ))}
            
            {isHomePage && (
              <motion.div 
                variants={itemVariants}
                className="border-t border-primary-darker/30 pt-4 mt-4"
              >
                <p className="text-white text-sm font-medium mb-3 px-4 opacity-80">Page Sections</p>
                {homeNavLinks.map((link) => (
                  <motion.button
                    key={link.href}
                    variants={itemVariants}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="block w-full text-left px-4 py-4 rounded-lg text-base font-medium text-white hover:text-accent-foreground hover:bg-primary-darker/30 active:bg-primary-darker/50 transition-all duration-300 touch-manipulation"
                    onClick={() => {
                      scrollToSection(link.href.substring(1));
                      onClose();
                    }}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
            
            <motion.div 
              variants={itemVariants}
              className="space-y-3 pt-4 border-t border-primary-darker/30 mt-4"
            >
              <motion.a 
                href="https://design.missionmb.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-white py-3 font-medium"
                  onClick={onClose}
                >
                  Try 3D Designer
                </Button>
              </motion.a>
              <motion.a 
                href="/contact#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-white py-3 font-medium"
                  onClick={onClose}
                >
                  Get Quote
                </Button>
              </motion.a>
              <motion.div 
                variants={itemVariants}
                className="text-center text-white text-sm pt-3 space-y-1"
              >
                <p className="font-medium">(321) 977-5059</p>
                <p className="opacity-80">info@missionmb.com</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;