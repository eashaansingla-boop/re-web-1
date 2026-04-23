import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal pt-20 pb-10 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand section */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-display font-bold tracking-tighter">
              LUXE<span className="text-gold">ESTATE</span>
            </Link>
            <p className="text-gray-600 leading-relaxed">
              Redefining luxury real estate in Dubai. We provide bespoke property solutions for elite clientele worldwide.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 glass-light rounded-full flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-gray-600">
              <li><Link href="/properties" className="hover:text-gold transition-colors">All Properties</Link></li>
              <li><Link href="/off-plan" className="hover:text-gold transition-colors">Off-Plan Projects</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Locations</h3>
            <ul className="space-y-4 text-gray-600">
              <li>Downtown Dubai</li>
              <li>Palm Jumeirah</li>
              <li>Dubai Marina</li>
              <li>Business Bay</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold" />
                <span>+971 55 513 5151</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold" />
                <span>info@luxeestate.ae</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <span>Level 25, Burj Khalifa, Downtown Dubai, UAE</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Luxe Estate Dubai. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
