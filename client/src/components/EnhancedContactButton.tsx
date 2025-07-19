import { Button } from "@/components/ui/button";
import { Phone, MessageSquare, Calendar, MapPin } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/hooks/use-analytics";

interface EnhancedContactButtonProps {
  variant?: "phone" | "form" | "directions" | "schedule";
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
}

const EnhancedContactButton = ({ 
  variant = "phone", 
  size = "md", 
  className = "",
  showIcon = true
}: EnhancedContactButtonProps) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    
    // Track the specific action
    trackEvent(`${variant}_button_click`, 'engagement', variant);
    
    setTimeout(() => setIsClicked(false), 200);
  };

  const configs = {
    phone: {
      icon: Phone,
      text: "Call (321) 977-5059",
      href: "tel:+13219775059",
      bgColor: "bg-accent hover:bg-accent/90",
      textColor: "text-white"
    },
    form: {
      icon: MessageSquare,
      text: "Get Free Quote",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform",
      bgColor: "bg-primary hover:bg-primary/90",
      textColor: "text-white"
    },
    directions: {
      icon: MapPin,
      text: "Get Directions",
      href: "https://maps.google.com/?q=Titusville,FL+32780",
      bgColor: "bg-neutral-700 hover:bg-neutral-600",
      textColor: "text-white"
    },
    schedule: {
      icon: Calendar,
      text: "Schedule Visit",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform",
      bgColor: "bg-green-600 hover:bg-green-500",
      textColor: "text-white"
    }
  };

  const config = configs[variant];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "text-sm px-3 py-2",
    md: "text-base px-4 py-2",
    lg: "text-lg px-6 py-3"
  };

  return (
    <a 
      href={config.href}
      target={variant === "phone" ? "_self" : "_blank"}
      rel={variant === "phone" ? "" : "noopener noreferrer"}
      onClick={handleClick}
      className="inline-block"
    >
      <Button 
        className={`
          ${config.bgColor} 
          ${config.textColor} 
          ${sizeClasses[size]}
          ${className}
          transition-all duration-200 
          ${isClicked ? 'scale-95' : 'scale-100'}
          hover:scale-105 
          active:scale-95
          shadow-lg hover:shadow-xl
          border-0
          font-medium
          min-h-[44px]
          touch-manipulation
        `}
      >
        {showIcon && <Icon className="mr-2 h-4 w-4" />}
        {config.text}
      </Button>
    </a>
  );
};

export default EnhancedContactButton;