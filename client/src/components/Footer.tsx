import { Link } from "wouter";
import Logo from "./Logo";
import { Facebook, Instagram, Linkedin, Mail, Phone, Clock } from "lucide-react";
import { navLinks, buildingTypes } from "@/lib/constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Mission Metal Buildings</h3>
            <p className="text-neutral-300 mb-4">
              Premium metal buildings designed and built for Florida's unique climate and requirements.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/profile.php?id=61573634519988" 
                className="text-white hover:text-accent transition-colors" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <div className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
                      {link.label}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 3: Building Types */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Building Types</h3>
            <ul className="space-y-2">
              {buildingTypes.map((type) => (
                <li key={type.value}>
                  <Link href="/products">
                    <div className="text-neutral-300 hover:text-white transition-colors cursor-pointer">
                      {type.label}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Mail className="h-5 w-5 text-accent mt-1" />
                <a 
                  href="mailto:info@missionmb.com" 
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  info@missionmb.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-accent mt-1" />
                <a 
                  href="tel:+1234567890" 
                  className="text-neutral-300 hover:text-white transition-colors"
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="text-neutral-300">Mon-Fri: 8AM-5PM</p>
                  <p className="text-neutral-300">Sat: 9AM-2PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Mission Metal Buildings. All rights reserved. Owner: Christian Hale
            </p>
            <div className="flex space-x-4 text-sm">
              <Link href="/privacy-policy">
                <div className="text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </div>
              </Link>
              <Link href="/privacy-policy">
                <div className="text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  Terms of Service
                </div>
              </Link>
              <Link href="/accessibility">
                <div className="text-neutral-400 hover:text-white transition-colors cursor-pointer">
                  Accessibility
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
