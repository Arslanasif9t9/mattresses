import { motion } from 'framer-motion';
import { MapPin, Truck, Clock, Award, Heart, Leaf, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const About = () => {
  const values = [
    { icon: Heart, title: 'Customer First', desc: 'Your comfort and satisfaction is our top priority' },
    { icon: Award, title: 'Premium Quality', desc: 'Only the finest materials in every mattress' },
    { icon: Leaf, title: 'Eco-Friendly', desc: 'Sustainable practices and organic options' },
    { icon: Truck, title: 'Free Delivery', desc: 'Complimentary delivery across Vancouver' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-gold/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">
              About <span className="text-gold">DreamRest</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Vancouver's trusted destination for premium sleep solutions since 2015.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-medium uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2 mb-6">
                Crafting Dreams, One Mattress at a Time
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                DreamRest was founded with a simple mission: to help Vancouver residents achieve 
                the perfect night's sleep. We believe that quality sleep is the foundation of 
                a healthy, happy life.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our team carefully selects each mattress in our collection, ensuring it meets 
                our strict standards for comfort, durability, and value. From eco-friendly 
                bio foam to luxurious bamboo blends, we offer options for every sleeper.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With free delivery across the Greater Vancouver Area and our 100-night trial, 
                we make it easy to find your perfect mattress risk-free.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800"
                alt="Our showroom"
                className="rounded-3xl shadow-2xl"
              />
              <motion.div
                className="absolute -bottom-6 -left-6 bg-gold p-6 rounded-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-3xl font-bold text-midnight">9+</p>
                <p className="text-midnight/70">Years of Excellence</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-2">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                className="bg-card p-8 rounded-2xl text-center glass-card hover-lift"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-primary-foreground rounded-3xl p-12 md:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-8 h-8 text-gold" />
                  <span className="text-gold font-medium uppercase tracking-wider">Delivery Area</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                  Free Delivery Across Vancouver
                </h2>
                <p className="text-primary-foreground/70 mb-8 leading-relaxed">
                  We offer complimentary delivery to all areas within the Greater Vancouver Area, 
                  including Vancouver, Burnaby, Richmond, Surrey, Coquitlam, North Vancouver, 
                  West Vancouver, and more.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Truck className="w-6 h-6 text-gold" />
                    <span>Free white-glove delivery service</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="w-6 h-6 text-gold" />
                    <span>Delivery within 3-5 business days</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Award className="w-6 h-6 text-gold" />
                    <span>Professional setup included</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-primary-foreground/10 rounded-2xl p-8"
              >
                <h3 className="font-serif text-2xl font-bold mb-6">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Phone className="w-5 h-5 text-gold" />
                    <a href="tel:+16041234567" className="hover:text-gold transition-colors">
                      +1 (604) 123-4567
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-gold" />
                    <a href="mailto:info@dreamrest.ca" className="hover:text-gold transition-colors">
                      info@dreamrest.ca
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapPin className="w-5 h-5 text-gold" />
                    <span>Vancouver, BC, Canada</span>
                  </div>
                </div>

                <Button
                  className="w-full mt-8 bg-gold text-midnight hover:bg-gold/90"
                  onClick={() => window.open('https://wa.me/16041234567', '_blank')}
                >
                  Chat on WhatsApp
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
