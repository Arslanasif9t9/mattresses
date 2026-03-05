import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Sparkles, CheckCircle, XCircle } from 'lucide-react';
import { Product, categoryLabels } from '@/data/products';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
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
              <Badge className="bg-flame text-accent-foreground font-semibold px-3 py-1">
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
            <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Category */}
            <p className="text-xs font-medium text-flame uppercase tracking-wider mb-2">
              {categoryLabels[product.category]}
            </p>

            {/* Name */}
            <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-flame transition-colors uppercase">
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
                        ? 'text-flame fill-flame'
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
              <span className="text-2xl font-bold text-foreground">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mt-3">
              {product.inStock ? (
                <span className="inline-flex items-center gap-1 text-xs text-whatsapp font-medium">
                  <CheckCircle className="w-3 h-3" /> In Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs text-destructive font-medium">
                  <XCircle className="w-3 h-3" /> Out of Stock
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};
