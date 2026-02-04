import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Clock, Award, Sparkles, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

const Home = () => {
  const featuredProducts = products.filter(p => p.badge).slice(0, 4);

  const features = [
    { icon: Truck, title: 'Free Delivery', desc: 'Free shipping in Vancouver area' },
    { icon: Shield, title: '10-Year Warranty', desc: 'Peace of mind guaranteed' },
    { icon: Clock, title: '100-Night Trial', desc: 'Risk-free sleep test' },
    { icon: Award, title: 'Premium Quality', desc: 'Certified materials only' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-gold/10 blur-3xl"
            animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-lavender/10 blur-3xl"
            animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute top-1/2 right-1/4 floating"
          >
            <Moon className="w-12 h-12 text-gold/30" />
          </motion.div>
          <motion.div
            className="absolute top-1/3 left-1/4 floating-delayed"
          >
            <Sparkles className="w-8 h-8 text-cream/20" />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-medium mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Sparkles className="w-4 h-4" />
                Vancouver's Premium Sleep Destination
              </motion.span>

              <motion.h1
                className="text-5xl md:text-7xl font-serif font-bold text-cream leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Sleep Like
                <br />
                <span className="text-gold">Never Before</span>
              </motion.h1>

              <motion.p
                className="text-xl text-cream/70 mb-8 max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Discover our handcrafted collection of premium mattresses, 
                designed for the perfect night's rest. Free delivery across Vancouver.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link to="/mattresses">
                  <Button size="lg" className="bg-gold text-midnight hover:bg-gold/90 text-lg px-8 h-14 animate-pulse-glow">
                    Explore Collection
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/sleep-quiz">
                  <Button size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10 text-lg px-8 h-14">
                    Find Your Perfect Mattress
                  </Button>
                </Link>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                className="flex items-center gap-6 mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-cream/20 border-2 border-midnight flex items-center justify-center"
                    >
                      <Star className="w-4 h-4 text-gold fill-gold" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-cream font-semibold">5,000+ Happy Customers</p>
                  <p className="text-cream/60 text-sm">4.9 Average Rating</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative">
                <motion.img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
                  alt="Premium Mattress"
                  className="rounded-3xl shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="text-sm text-muted-foreground">Starting from</p>
                  <p className="text-3xl font-bold text-primary">$599</p>
                </motion.div>
                <motion.div
                  className="absolute -top-4 -right-4 bg-gold p-4 rounded-xl shadow-xl"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <p className="text-midnight font-bold text-sm">Free Delivery</p>
                  <p className="text-midnight/70 text-xs">Vancouver Area</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-3 bg-gold rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Bar */}
      <section className="py-8 bg-secondary border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{feature.title}</p>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider">Our Collection</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2 mb-4">
              Featured Mattresses
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular mattresses, carefully crafted for every sleep style and preference.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/mattresses">
              <Button size="lg" variant="outline" className="group">
                View All Mattresses
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider">Comfort Levels</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2 mb-4">
              Find Your Perfect Feel
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Soft & Plush', 
                emoji: '☁️', 
                desc: 'Cloud-like comfort for side sleepers',
                link: '/mattresses?category=soft',
                image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600'
              },
              { 
                title: 'Medium Comfort', 
                emoji: '🌙', 
                desc: 'Perfect balance for all sleep positions',
                link: '/mattresses?category=medium',
                image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600'
              },
              { 
                title: 'Extra Firm', 
                emoji: '🏔️', 
                desc: 'Maximum support for back & stomach sleepers',
                link: '/mattresses?category=extra-firm',
                image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'
              },
            ].map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={cat.link}>
                  <motion.div
                    className="relative h-80 rounded-3xl overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <span className="text-5xl mb-4 block">{cat.emoji}</span>
                      <h3 className="text-2xl font-serif font-bold text-cream mb-2">{cat.title}</h3>
                      <p className="text-cream/70">{cat.desc}</p>
                      <motion.span
                        className="inline-flex items-center gap-2 mt-4 text-gold font-medium"
                        whileHover={{ x: 5 }}
                      >
                        Explore <ArrowRight className="w-4 h-4" />
                      </motion.span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sleep Quiz CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-gold/5 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              className="text-6xl mb-6 block"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🛏️
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-serif font-bold text-cream mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Not Sure Which Mattress is Right for You?
            </motion.h2>
            <motion.p
              className="text-xl text-cream/70 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Take our 2-minute Sleep Quiz and get personalized mattress recommendations based on your sleep habits and preferences.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/sleep-quiz">
                <Button size="lg" className="bg-gold text-midnight hover:bg-gold/90 text-lg px-12 h-16">
                  Take the Sleep Quiz
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mt-2">
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah M.', location: 'Vancouver, BC', text: 'Best mattress I\'ve ever owned! The bamboo foam keeps me cool all night. Delivery was super fast too.', rating: 5 },
              { name: 'James T.', location: 'Burnaby, BC', text: 'The sleep quiz helped me find the perfect firmness. My back pain is gone after just 2 weeks!', rating: 5 },
              { name: 'Emily R.', location: 'Richmond, BC', text: 'Amazing customer service and the WhatsApp ordering was so convenient. Highly recommend!', rating: 5 },
            ].map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                className="bg-card p-8 rounded-2xl glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
