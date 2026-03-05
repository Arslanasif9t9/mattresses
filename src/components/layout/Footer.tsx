import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wrench, MapPin, Phone, Mail, Truck } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Wrench className="w-8 h-8 text-flame" />
              <span className="text-2xl font-display font-bold uppercase">
                Auto<span className="text-flame">Zone</span>Pro
              </span>
            </Link>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Premium auto parts and accessories for every vehicle.
              Fast delivery across Vancouver and the Greater Vancouver Area.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-display text-lg font-semibold mb-4 uppercase">Quick Links</h4>
            <ul className="space-y-3">
              {['All Parts', 'Part Finder', 'About'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-primary-foreground/70 hover:text-flame transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-display text-lg font-semibold mb-4 uppercase">Categories</h4>
            <ul className="space-y-3">
              {['Engine Parts', 'Bumpers', 'Headlights', 'Steering Wheels', 'Brake Pads', 'Tyres'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="text-primary-foreground/70 hover:text-flame transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-display text-lg font-semibold mb-4 uppercase">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-flame flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">
                  Vancouver, BC, Canada<br />
                  Greater Vancouver Area
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-flame flex-shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  Fast Delivery in Vancouver
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-flame flex-shrink-0" />
                <a href="tel:+16041234567" className="text-primary-foreground/70 hover:text-flame text-sm">
                  +1 (604) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-flame flex-shrink-0" />
                <a href="mailto:info@autozonepro.ca" className="text-primary-foreground/70 hover:text-flame text-sm">
                  info@autozonepro.ca
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © 2024 AutoZonePro. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/about" className="text-primary-foreground/50 hover:text-flame text-sm">
                Privacy Policy
              </Link>
              <Link to="/about" className="text-primary-foreground/50 hover:text-flame text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
