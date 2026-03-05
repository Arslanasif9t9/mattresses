import { motion } from 'framer-motion';
import { MapPin, Truck, Clock, Award, Heart, Wrench, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const About = () => {
  const values = [
    { icon: Heart, title: 'Customer First', desc: 'Your satisfaction drives everything we do' },
    { icon: Award, title: 'Quality Parts', desc: 'OEM & certified aftermarket parts only' },
    { icon: Wrench, title: 'Expert Team', desc: 'Auto specialists to help you find the right part' },
    { icon: Truck, title: 'Fast Delivery', desc: 'Quick shipping across Greater Vancouver' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-flame/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-6 uppercase">
              About <span className="text-flame">AutoZonePro</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Vancouver's trusted destination for premium auto parts since 2018.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-flame font-medium uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 mb-6 uppercase">
                Built for Car Enthusiasts
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                AutoZonePro was founded by car enthusiasts who were tired of overpriced, low-quality parts.
                We source directly from OEM manufacturers and trusted aftermarket brands to bring you the best parts at fair prices.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Whether you're doing a weekend brake job or building a track car, we have the parts and expertise to help.
                Our team of auto specialists is always ready to help you find exactly what you need.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With fast delivery across the Greater Vancouver Area and hassle-free returns, we make buying auto parts easy and reliable.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800"
                alt="Our workshop"
                className="rounded-3xl shadow-2xl"
              />
              <motion.div
                className="absolute -bottom-6 -left-6 bg-flame p-6 rounded-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-3xl font-bold text-accent-foreground">7+</p>
                <p className="text-accent-foreground/70">Years in Business</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-flame font-medium uppercase tracking-wider">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2 uppercase">Our Values</h2>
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
                <div className="w-16 h-16 rounded-2xl bg-flame/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-flame" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 uppercase">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary text-primary-foreground rounded-3xl p-12 md:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-8 h-8 text-flame" />
                  <span className="text-flame font-medium uppercase tracking-wider">Delivery Area</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 uppercase">Fast Delivery Across Vancouver</h2>
                <p className="text-primary-foreground/70 mb-8 leading-relaxed">
                  We deliver to all areas within the Greater Vancouver Area including Vancouver, Burnaby, Richmond, Surrey, Coquitlam, North Vancouver, and more.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4"><Truck className="w-6 h-6 text-flame" /><span>Quick delivery service</span></div>
                  <div className="flex items-center gap-4"><Clock className="w-6 h-6 text-flame" /><span>Same-week delivery available</span></div>
                  <div className="flex items-center gap-4"><Award className="w-6 h-6 text-flame" /><span>Secure packaging guaranteed</span></div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-primary-foreground/10 rounded-2xl p-8">
                <h3 className="font-display text-2xl font-bold mb-6 uppercase">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4"><Phone className="w-5 h-5 text-flame" /><a href="tel:+16041234567" className="hover:text-flame transition-colors">+1 (604) 123-4567</a></div>
                  <div className="flex items-center gap-4"><Mail className="w-5 h-5 text-flame" /><a href="mailto:info@autozonepro.ca" className="hover:text-flame transition-colors">info@autozonepro.ca</a></div>
                  <div className="flex items-center gap-4"><MapPin className="w-5 h-5 text-flame" /><span>Vancouver, BC, Canada</span></div>
                </div>
                <Button
                  className="w-full mt-8 bg-flame text-accent-foreground hover:bg-flame/90 uppercase font-display"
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
