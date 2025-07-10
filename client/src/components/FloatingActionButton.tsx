import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Calculator, X } from "lucide-react";

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const actions = [
    {
      icon: Phone,
      label: "Call Now",
      href: "tel:+13219775059",
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      icon: Calculator,
      label: "3D Designer",
      href: "https://design.missionmb.com/",
      color: "bg-accent hover:bg-accent/90",
      external: true
    },
    {
      icon: MessageCircle,
      label: "Get Quote",
      href: "/contact",
      color: "bg-blue-500 hover:bg-blue-600"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 md:hidden">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 right-0 space-y-3"
          >
            {actions.map((action, index) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <a
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 group"
                >
                  <span className="bg-white text-gray-800 px-3 py-2 rounded-lg shadow-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {action.label}
                  </span>
                  <Button
                    size="sm"
                    className={`${action.color} text-white shadow-xl w-12 h-12 rounded-full p-0 font-bold border-2 border-white`}
                  >
                    <action.icon className="h-5 w-5" />
                  </Button>
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleMenu}
        className="bg-primary hover:bg-primary/90 text-white shadow-xl w-14 h-14 rounded-full flex items-center justify-center border-2 border-white font-bold"
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Phone className="h-6 w-6" />}
        </motion.div>
      </motion.button>
    </div>
  );
};

export default FloatingActionButton;