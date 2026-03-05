import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'All Parts' },
  { href: '/part-finder', label: 'Part Finder' },
  { href: '/about', label: 'About' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-card border-b"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2"
            >
              <Wrench className="w-8 h-8 text-flame" />
              <span className="text-2xl font-display font-bold text-foreground uppercase tracking-wider">
                Auto<span className="text-flame">Zone</span>Pro
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="relative group"
              >
                <span className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                  location.pathname === link.href 
                    ? 'text-flame' 
                    : 'text-foreground/80 hover:text-foreground'
                }`}>
                  {link.label}
                </span>
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-flame origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: location.pathname === link.href ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/shop">
              <Button className="bg-flame text-accent-foreground hover:bg-flame/90 font-semibold uppercase tracking-wider">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Shop Parts
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-t"
          >
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium uppercase py-2 ${
                    location.pathname === link.href 
                      ? 'text-flame' 
                      : 'text-foreground/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/shop" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-flame text-accent-foreground hover:bg-flame/90 mt-4 uppercase">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Shop Parts
                </Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
