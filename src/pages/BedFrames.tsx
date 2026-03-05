import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

const BedFrames = () => {
  const bedFrames = products.filter(p => p.type === 'bed-frame');

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Bed Frames
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete your bedroom with our stylish and sturdy bed frames.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bedFrames.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BedFrames;
