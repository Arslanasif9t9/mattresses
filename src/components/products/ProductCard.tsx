import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Sparkles } from 'lucide-react';
import { Product, sizeLabels, Size } from '@/data/products';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const minPrice = Math.min(...Object.values(product.price).filter(p => p > 0));
  const defaultSize = product.sizes[0] as Size;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/product/${product.id}`}>
        <motion.div
          className="group relative bg-card rounded-2xl overflow-hidden glass-card hover-lift cursor-pointer"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-gold text-midnight font-semibold px-3 py-1">
                <Sparkles className="w-3 h-3 mr-1" />
                {product.badge}
              </Badge>
            </div>
          )}

          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Category */}
            {product.category && (
              <p className="text-xs font-medium text-gold uppercase tracking-wider mb-2">
                {product.category.replace('-', ' ')}
              </p>
            )}

            {/* Name */}
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'text-gold fill-gold'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">
                ${minPrice}
              </span>
              <span className="text-sm text-muted-foreground">
                from • {sizeLabels[defaultSize].split(' ')[0]}
              </span>
            </div>

            {/* Available Sizes */}
            <div className="flex gap-2 mt-4">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="px-2 py-1 text-xs bg-muted rounded-full text-muted-foreground"
                >
                  {size.charAt(0).toUpperCase() + size.slice(1)}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};
