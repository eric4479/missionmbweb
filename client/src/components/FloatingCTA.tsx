import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Wrench, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/hooks/use-analytics";

const FloatingCTA = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast();

  // Show button after scrolling down a bit
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactClick = () => {
    trackEvent('floating_cta_click', 'engagement', 'get_quote');
    
    const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform";
    const params = new URLSearchParams({
      'entry.102321168': 'Yes',
      'entry.1000057': 'I am a new customer'
    });
    
    const finalUrl = `${googleFormUrl}?${params.toString()}`;
    window.open(finalUrl, '_blank');
    
    toast({
      title: "Opening Contact Form",
      description: "We'll respond within 24 hours!",
      variant: "default",
    });
    
    setIsOpen(false);
  };

  const handle3DDesignerClick = () => {
    trackEvent('floating_cta_click', 'engagement', '3d_designer');
    window.open('https://design.missionmb.com/', '_blank');
    toast({
      title: "Launching 3D Designer",
      description: "Design your perfect building now!",
      variant: "default",
    });
    setIsOpen(false);
  };

  const handleCallClick = () => {
    trackEvent('floating_cta_click', 'engagement', 'phone_call');
    window.location.href = 'tel:+13219775059';
    setIsOpen(false);
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0, y: 100 },
    visible: { opacity: 1, scale: 1, y: 0 },
    tap: { scale: 0.95 }
  };

  const menuVariants = {
    closed: { opacity: 0, scale: 0, y: 20 },
    open: { opacity: 1, scale: 1, y: 0 }
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Floating Action Menu */}
      <div className="fixed bottom-6 left-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ duration: 0.2, staggerChildren: 0.05 }}
              className="absolute bottom-16 left-0 space-y-3"
            >
              {/* 3D Designer Button */}
              <motion.div variants={menuVariants}>
                <Button
                  onClick={handle3DDesignerClick}
                  className="bg-accent hover:bg-accent/90 text-white shadow-lg w-full justify-start px-4 py-3 rounded-full"
                  size="lg"
                >
                  <Wrench className="h-5 w-5 mr-3" />
                  <span className="font-medium">3D Designer</span>
                </Button>
              </motion.div>

              {/* Contact Form Button */}
              <motion.div variants={menuVariants}>
                <Button
                  onClick={handleContactClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg w-full justify-start px-4 py-3 rounded-full"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5 mr-3" />
                  <span className="font-medium">Get Quote</span>
                </Button>
              </motion.div>

              {/* Call Button */}
              <motion.div variants={menuVariants}>
                <Button
                  onClick={handleCallClick}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg w-full justify-start px-4 py-3 rounded-full"
                  size="lg"
                >
                  <Phone className="h-5 w-5 mr-3" />
                  <span className="font-medium">(321) 977-5059</span>
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main FAB */}
        <motion.div
          variants={buttonVariants}
          initial="hidden"
          animate="visible"
          whileTap="tap"
          transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
        >
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className={`h-14 w-14 rounded-full shadow-lg transition-all duration-300 ${
              isOpen 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-accent hover:bg-accent/90'
            } text-white`}
            size="lg"
          >
            <motion.div
              animate={{ rotate: isOpen ? 45 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Phone className="h-6 w-6" />}
            </motion.div>
          </Button>
        </motion.div>

        {/* Pulsing animation when closed */}
        {!isOpen && (
          <motion.div
            className="absolute inset-0 rounded-full bg-accent/30"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </div>
    </>
  );
};

export default FloatingCTA;