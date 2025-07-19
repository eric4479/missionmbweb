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
          className="md:hidden overflow-hidden pb-4 bg-primary/95 backdrop-blur-sm border-t border-primary-darker/30 shadow-lg"
        >
          <motion.div className="flex flex-col space-y-1 pt-4">
            {navLinks.map((link) => (
              <motion.div
                key={link.href}
                variants={itemVariants}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {link.external ? (
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 cursor-pointer text-white hover:text-accent-foreground hover:bg-primary-darker/30"
                    onClick={onClose}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href}>
                    <div
                      className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 cursor-pointer ${
                        location === link.href
                          ? "text-accent bg-primary-darker/50 border-l-4 border-accent"
                          : "text-white hover:text-accent-foreground hover:bg-primary-darker/30"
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
                )}
              </motion.div>
            ))}

            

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
                  className="w-full bg-accent hover:bg-accent/90 text-white py-3 font-medium shadow-lg"
                  onClick={onClose}
                >
                  🎨 Try 3D Designer
                </Button>
              </motion.a>
              
              <motion.div 
                variants={itemVariants}
                className="text-center text-white text-sm pt-3 space-y-2"
              >
                <a href="tel:+13219775059" className="block font-medium text-accent hover:underline">
                  📞 (321) 977-5059
                </a>
                <a 
                  href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block opacity-80 hover:opacity-100"
                  onClick={onClose}
                >
                  ✉️ Contact Form
                </a>
                <p className="text-xs opacity-70">Mon-Fri 8AM-5PM</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;