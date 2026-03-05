import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, Shield, RotateCcw, Check, MessageCircle, ArrowLeft, Minus, Plus } from 'lucide-react';
import { getProductById, categoryLabels, products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/products/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = product.price * quantity;

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering:\n\n` +
      `🔧 Product: ${product.name}\n` +
      `📂 Category: ${categoryLabels[product.category]}\n` +
      `💰 Price: $${product.price} each\n` +
      `📦 Quantity: ${quantity}\n` +
      `💵 Total: $${totalPrice}\n\n` +
      `Please provide delivery details to Vancouver area.`
    );
    window.open(`https://wa.me/16041234567?text=${message}`, '_blank');
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const trustFeatures = [
    { icon: Truck, text: 'Fast Delivery in Vancouver' },
    { icon: Shield, text: 'Quality Guaranteed' },
    { icon: RotateCcw, text: '30-Day Returns' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-secondary py-4">
        <div className="container mx-auto px-4">
          <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
              {product.badge && (
                <Badge className="absolute top-6 left-6 bg-flame text-accent-foreground text-lg px-4 py-2">
                  {product.badge}
                </Badge>
              )}
            </div>

            <div className="flex gap-4">
              {[product.image, product.image, product.image].map((img, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-flame' : 'border-transparent'
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <p className="text-flame font-medium uppercase tracking-wider text-sm">
              {categoryLabels[product.category]}
              {product.subCategory && ` • ${product.subCategory.replace('-', ' ')}`}
            </p>

            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground uppercase">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-flame fill-flame'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {product.features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm"
                >
                  <Check className="w-4 h-4 text-flame" />
                  {feature}
                </span>
              ))}
            </div>

            {/* Quantity */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-xl">
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="rounded-l-xl">
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-16 text-center font-semibold">{quantity}</span>
                  <Button variant="ghost" size="icon" onClick={() => setQuantity(quantity + 1)} className="rounded-r-xl">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-foreground">${totalPrice}</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">${product.originalPrice * quantity}</span>
              )}
              {quantity > 1 && (
                <span className="text-muted-foreground">(${product.price} each)</span>
              )}
            </div>

            {/* Order Button */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                onClick={handleWhatsAppOrder}
                className="w-full bg-whatsapp hover:bg-whatsapp/90 text-primary-foreground text-lg h-16 uppercase font-display tracking-wider"
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                Order via WhatsApp
              </Button>
            </motion.div>

            {/* Trust Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              {trustFeatures.map((feature) => (
                <div key={feature.text} className="text-center">
                  <feature.icon className="w-8 h-8 mx-auto text-flame mb-2" />
                  <p className="text-sm text-muted-foreground">{feature.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-24">
            <motion.h2
              className="text-3xl font-display font-bold text-foreground mb-8 uppercase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Related Parts
            </motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
