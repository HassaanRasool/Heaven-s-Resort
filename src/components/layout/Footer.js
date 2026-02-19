import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-gold-400">HEAVENS RESORT</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the pinnacle of luxury and tranquility. Your sanctuary above the clouds.
            </p>
            <div className="flex space-x-4 pt-2">
              <SocialLink icon={Instagram} href="#" />
              <SocialLink icon={Facebook} href="#" />
              <SocialLink icon={Twitter} href="#" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Explore</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><FooterLink href="/rooms">Accommodations</FooterLink></li>
              <li><FooterLink href="/dining">Fine Dining</FooterLink></li>
              <li><FooterLink href="/wellness">Spa & Wellness</FooterLink></li>
              <li><FooterLink href="/gallery">Gallery</FooterLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
                <span>123 Paradise Lane, Sky Valley<br />Luxury District, 54321</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold-500 shrink-0" />
                <span>concierge@heavensresort.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and updates.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-gray-800 border-none text-white placeholder-gray-500 rounded px-4 py-3 focus:ring-1 focus:ring-gold-500 outline-none transition"
              />
              <button className="bg-gold-600 text-white font-semibold py-3 rounded hover:bg-gold-700 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Heavens Resort. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon: Icon, href }) {
  return (
    <a href={href} className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gold-600 hover:text-white transition-colors duration-300 text-gray-400">
      <Icon className="w-5 h-5" />
    </a>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link href={href} className="hover:text-gold-400 transition-colors duration-200">
      {children}
    </Link>
  );
}
