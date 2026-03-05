import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';
import { products, Category, Size, subCategories } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

const Mattresses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  
  const categoryParam = searchParams.get('category') as Category | null;
  
  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    categoryParam ? [categoryParam] : []
  );
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<Size[]>([]);

  const mattresses = products.filter(p => p.type === 'mattress');

  const filteredProducts = useMemo(() => {
    return mattresses.filter(product => {
      if (selectedCategories.length > 0 && product.category && !selectedCategories.includes(product.category)) {
        return false;
      }
      if (selectedSubCategories.length > 0 && product.subCategory && !selectedSubCategories.includes(product.subCategory)) {
        return false;
      }
      if (selectedSizes.length > 0 && !product.sizes.some(s => selectedSizes.includes(s))) {
        return false;
      }
      return true;
    });
  }, [mattresses, selectedCategories, selectedSubCategories, selectedSizes]);

  const toggleCategory = (cat: Category) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleSubCategory = (sub: string) => {
    setSelectedSubCategories(prev => 
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    );
  };

  const toggleSize = (size: Size) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubCategories([]);
    setSelectedSizes([]);
    setSearchParams({});
  };

  const categories: { id: Category; label: string; emoji: string }[] = [
    { id: 'soft', label: 'Soft', emoji: '☁️' },
    { id: 'medium', label: 'Medium', emoji: '🌙' },
    { id: 'extra-firm', label: 'Extra Firm', emoji: '🏔️' },
  ];

  const sizes: { id: Size; label: string }[] = [
    { id: 'single', label: 'Single' },
    { id: 'double', label: 'Double' },
    { id: 'queen', label: 'Queen' },
    { id: 'king', label: 'King' },
  ];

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
              Premium Mattresses
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover your perfect sleep companion from our collection of handcrafted mattresses.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex justify-between items-center">
            <p className="text-muted-foreground">{filteredProducts.length} mattresses</p>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Sidebar Filters */}
          <motion.aside
            className={`lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-card p-6 rounded-2xl glass-card sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif text-xl font-semibold">Filters</h3>
                {(selectedCategories.length > 0 || selectedSubCategories.length > 0 || selectedSizes.length > 0) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-1" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Firmness */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                  Firmness
                </h4>
                <div className="space-y-3">
                  {categories.map(cat => (
                    <label
                      key={cat.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <Checkbox
                        checked={selectedCategories.includes(cat.id)}
                        onCheckedChange={() => toggleCategory(cat.id)}
                      />
                      <span className="group-hover:text-gold transition-colors">
                        {cat.emoji} {cat.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sub-categories */}
              {selectedCategories.length > 0 && (
                <div className="mb-8">
                  <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                    Material Type
                  </h4>
                  <div className="space-y-3">
                    {selectedCategories.flatMap(cat => 
                      subCategories[cat].map(sub => (
                        <label
                          key={sub.id}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <Checkbox
                            checked={selectedSubCategories.includes(sub.id)}
                            onCheckedChange={() => toggleSubCategory(sub.id)}
                          />
                          <span className="group-hover:text-gold transition-colors text-sm">
                            {sub.name}
                          </span>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Size */}
              <div className="mb-8">
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">
                  Size
                </h4>
                <div className="space-y-3">
                  {sizes.map(size => (
                    <label
                      key={size.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <Checkbox
                        checked={selectedSizes.includes(size.id)}
                        onCheckedChange={() => toggleSize(size.id)}
                      />
                      <span className="group-hover:text-gold transition-colors">
                        {size.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-muted-foreground">{filteredProducts.length} mattresses found</p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-4xl mb-4">😴</p>
                <h3 className="text-xl font-semibold mb-2">No mattresses found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your filters</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mattresses;
