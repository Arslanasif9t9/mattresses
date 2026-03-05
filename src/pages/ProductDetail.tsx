import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Truck, Shield, RotateCcw, Check, MessageCircle, ArrowLeft, Minus, Plus } from 'lucide-react';
import { getProductById, sizeLabels, Size, products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ProductCard } from '@/components/products/ProductCard';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  
  const [selectedSize, setSelectedSize] = useState<Size>(product?.sizes[0] || 'queen');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/mattresses">
            <Button>Back to Mattresses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const price = product.price[selectedSize];
  const totalPrice = price * quantity;

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi! I'm interested in ordering:\n\n` +
      `🛏️ Product: ${product.name}\n` +
      `📏 Size: ${sizeLabels[selectedSize]}\n` +
      `💰 Price: $${price} each\n` +
      `📦 Quantity: ${quantity}\n` +
      `💵 Total: $${totalPrice}\n\n` +
      `Please provide delivery details to Vancouver area.`
    );
    window.open(`https://wa.me/16041234567?text=${message}`, '_blank');
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && p.type === product.type)
    .slice(0, 4);

  const features = [
    { icon: Truck, text: 'Free Delivery in Vancouver' },
    { icon: Shield, text: '10-Year Warranty' },
    { icon: RotateCcw, text: '100-Night Trial' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-secondary py-4">
        <div className="container mx-auto px-4">
          <Link to="/mattresses" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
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
                <Badge className="absolute top-6 left-6 bg-gold text-midnight text-lg px-4 py-2">
                  {product.badge}
                </Badge>
              )}
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex gap-4">
              {[product.image, product.image, product.image].map((img, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-gold' : 'border-transparent'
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
            {/* Category */}
            {product.category && (
              <p className="text-gold font-medium uppercase tracking-wider text-sm">
                {product.category.replace('-', ' ')} • {product.subCategory?.replace('-', ' ')}
              </p>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-gold fill-gold'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
              <span className="text-muted-foreground">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2">
              {product.features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm"
                >
                  <Check className="w-4 h-4 text-gold" />
                  {feature}
                </span>
              ))}
            </div>

            {/* Size Selection */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Select Size</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.sizes.map((size) => (
                  <motion.button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={product.price[size] === 0}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedSize === size
                        ? 'border-gold bg-gold/10'
                        : 'border-border hover:border-gold/50'
                    } ${product.price[size] === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    whileHover={{ scale: product.price[size] > 0 ? 1.02 : 1 }}
                    whileTap={{ scale: product.price[size] > 0 ? 0.98 : 1 }}
                  >
                    <p className="font-semibold capitalize">{size}</p>
                    <p className="text-sm text-muted-foreground">
                      {sizeLabels[size].split(' ').slice(1).join(' ')}
                    </p>
                    <p className="font-bold text-gold mt-1">
                      {product.price[size] > 0 ? `$${product.price[size]}` : 'N/A'}
                    </p>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-xl">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="rounded-l-xl"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-16 text-center font-semibold">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="rounded-r-xl"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-foreground">${totalPrice}</span>
              {quantity > 1 && (
                <span className="text-muted-foreground">(${price} each)</span>
              )}
            </div>

            {/* Order Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                size="lg"
                onClick={handleWhatsAppOrder}
                className="w-full bg-whatsapp hover:bg-whatsapp/90 text-primary-foreground text-lg h-16"
              >
                <MessageCircle className="w-6 h-6 mr-3" />
                Order via WhatsApp
              </Button>
            </motion.div>

            {/* Trust Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              {features.map((feature) => (
                <div key={feature.text} className="text-center">
                  <feature.icon className="w-8 h-8 mx-auto text-gold mb-2" />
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
              className="text-3xl font-serif font-bold text-foreground mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              You May Also Like
            </motion.h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
