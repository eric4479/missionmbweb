import { Link } from "wouter";
import Logo from "./Logo";
import { Facebook, Instagram, Linkedin, Clock, Phone, MessageCircle } from "lucide-react";
import { navLinks, buildingTypes } from "@/lib/constants";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white text-black pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1: About */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Mission Metal Buildings</h3>
            <p className="text-black mb-4 font-medium">
              Premium metal buildings designed and built for Florida's unique climate and requirements.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/people/Mission-Metal-Buildings/61578565648602/" 
                className="text-primary-900 hover:text-accent transition-colors" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/MissionMB" 
                className="text-primary-900 hover:text-accent transition-colors"
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/MissionMB" 
                className="text-primary-900 hover:text-accent transition-colors"
                target="_blank" 
                rel="noopener noreferrer"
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
                    <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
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
              <li>
                <Link href="/commercial-buildings">
                  <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                    Commercial Buildings
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/metal-garages">
                  <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                    Metal Garages
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/agricultural-barns">
                  <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                    Agricultural Barns
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/carports">
                  <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                    Carports
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Phone className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="text-black">Phone: <a href="tel:+13219775059" className="text-accent hover:underline font-medium">(321) 977-5059</a></p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <MessageCircle className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="text-black">Online Quote: <br /><a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-medium">Get Quote Form</a></p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="h-5 w-5 text-accent mt-1" />
                <div>
                  <p className="text-black font-medium">Mon.-Sat. 8a-6p</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-300 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-black text-sm mb-4 md:mb-0 font-medium">
              &copy; {currentYear} Mission Metal Buildings. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <Link href="/privacy-policy">
                <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                  Privacy Policy
                </div>
              </Link>
              <Link href="/terms-of-service">
                <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
                  Terms of Service
                </div>
              </Link>
              <Link href="/accessibility">
                <div className="text-black hover:text-accent transition-colors cursor-pointer font-medium">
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
