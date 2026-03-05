import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Clock, Award, Wrench, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, categoryLabels, Category } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

const Home = () => {
  const featuredProducts = products.filter(p => p.badge).slice(0, 4);

  const features = [
    { icon: Truck, title: 'Fast Delivery', desc: 'Quick shipping in Vancouver' },
    { icon: Shield, title: 'Quality Guaranteed', desc: 'OEM & premium aftermarket' },
    { icon: Clock, title: '30-Day Returns', desc: 'Hassle-free return policy' },
    { icon: Award, title: 'Expert Support', desc: 'Auto specialists on call' },
  ];

  const categories: { id: Category; emoji: string; image: string }[] = [
    { id: 'engine', emoji: '⚙️', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600' },
    { id: 'bumper', emoji: '🛡️', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600' },
    { id: 'headlight', emoji: '💡', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600' },
    { id: 'brake-pad', emoji: '🔧', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600' },
    { id: 'tyre', emoji: '🏎️', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600' },
    { id: 'steering-wheel', emoji: '🎯', image: 'https://images.unsplash.com/photo-1547744152-14d985cb937f?w=600' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-64 h-64 rounded-full bg-flame/10 blur-3xl"
            animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-electric/10 blur-3xl"
            animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div className="absolute top-1/2 right-1/4 floating">
            <Wrench className="w-12 h-12 text-flame/30" />
          </motion.div>
          <motion.div className="absolute top-1/3 left-1/4 floating-delayed">
            <Zap className="w-8 h-8 text-steel/20" />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-flame/20 text-flame text-sm font-medium mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Zap className="w-4 h-4" />
                Vancouver's #1 Auto Parts Store
              </motion.span>

              <motion.h1
                className="text-5xl md:text-7xl font-display font-bold text-steel leading-tight mb-6 uppercase"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Performance
                <br />
                <span className="text-flame">Auto Parts</span>
              </motion.h1>

              <motion.p
                className="text-xl text-steel/70 mb-8 max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Premium OEM & aftermarket parts for every vehicle.
                Engines, bumpers, headlights, brakes, tyres & more. Fast delivery across Vancouver.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Link to="/shop">
                  <Button size="lg" className="bg-flame text-accent-foreground hover:bg-flame/90 text-lg px-8 h-14 animate-pulse-glow uppercase font-display tracking-wider">
                    Browse Parts
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/part-finder">
                  <Button size="lg" variant="outline" className="border-steel/30 text-steel hover:bg-steel/10 text-lg px-8 h-14 uppercase font-display tracking-wider">
                    Find Your Part
                  </Button>
                </Link>
              </motion.div>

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
                      className="w-10 h-10 rounded-full bg-steel/20 border-2 border-dark flex items-center justify-center"
                    >
                      <Star className="w-4 h-4 text-flame fill-flame" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-steel font-semibold">10,000+ Parts Sold</p>
                  <p className="text-steel/60 text-sm">4.8 Average Rating</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative">
                <motion.img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800"
                  alt="Performance Auto Parts"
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
                  <p className="text-sm text-muted-foreground">Parts from</p>
                  <p className="text-3xl font-bold text-foreground">$69</p>
                </motion.div>
                <motion.div
                  className="absolute -top-4 -right-4 bg-flame p-4 rounded-xl shadow-xl"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <p className="text-accent-foreground font-bold text-sm">Fast Delivery</p>
                  <p className="text-accent-foreground/70 text-xs">Vancouver Area</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-steel/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-3 bg-flame rounded-full"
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
                <div className="w-12 h-12 rounded-xl bg-flame/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-flame" />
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
            <span className="text-flame font-medium text-sm uppercase tracking-wider">Top Picks</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2 mb-4 uppercase">
              Featured Parts
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our most popular auto parts, hand-picked for quality and performance.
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
            <Link to="/shop">
              <Button size="lg" variant="outline" className="group uppercase font-display tracking-wider">
                View All Parts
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
            <span className="text-flame font-medium text-sm uppercase tracking-wider">Shop by Category</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2 mb-4 uppercase">
              Find What You Need
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/shop?category=${cat.id}`}>
                  <motion.div
                    className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                  >
                    <img
                      src={cat.image}
                      alt={categoryLabels[cat.id]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8">
                      <span className="text-4xl mb-3 block">{cat.emoji}</span>
                      <h3 className="text-2xl font-display font-bold text-steel mb-1 uppercase">{categoryLabels[cat.id]}</h3>
                      <motion.span
                        className="inline-flex items-center gap-2 text-flame font-medium"
                        whileHover={{ x: 5 }}
                      >
                        Shop Now <ArrowRight className="w-4 h-4" />
                      </motion.span>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-flame/5 blur-3xl"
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
              🔧
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold text-steel mb-6 uppercase"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Can't Find Your Part?
            </motion.h2>
            <motion.p
              className="text-xl text-steel/70 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Use our Part Finder tool to search by vehicle type and get personalized recommendations for your ride.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/part-finder">
                <Button size="lg" className="bg-flame text-accent-foreground hover:bg-flame/90 text-lg px-12 h-16 uppercase font-display tracking-wider">
                  Find My Part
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
            <span className="text-flame font-medium text-sm uppercase tracking-wider">Reviews</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-2 uppercase">
              What Our Customers Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Mike D.', location: 'Vancouver, BC', text: 'Best auto parts store in Vancouver! The LED headlight kit transformed my night driving. Shipped next day.', rating: 5 },
              { name: 'Jason T.', location: 'Burnaby, BC', text: 'Ceramic brake pads are incredible. Zero dust and perfectly quiet. Will buy all my parts here from now on.', rating: 5 },
              { name: 'Priya S.', location: 'Surrey, BC', text: 'The WhatsApp ordering was so easy. Got my winter tyres delivered and installed same week. Amazing service!', rating: 5 },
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
                    <Star key={i} className="w-5 h-5 text-flame fill-flame" />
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
