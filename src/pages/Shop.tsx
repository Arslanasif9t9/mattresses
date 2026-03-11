import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, X, SlidersHorizontal } from 'lucide-react';
import { products, Category, categoryLabels, subCategories, priceRanges, VehicleType, vehicleTypeLabels, Brand, brandLabels } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const categoryParam = searchParams.get('category') as Category | null;

  const [selectedCategories, setSelectedCategories] = useState<Category[]>(
    categoryParam ? [categoryParam] : []
  );
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<VehicleType[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<Brand[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) return false;
      if (selectedSubCategories.length > 0 && product.subCategory && !selectedSubCategories.includes(product.subCategory)) return false;
      if (selectedVehicleTypes.length > 0 && !selectedVehicleTypes.includes(product.vehicleType)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
      if (selectedPriceRanges.length > 0) {
        const inRange = selectedPriceRanges.some(rangeId => {
          const range = priceRanges.find(r => r.id === rangeId);
          return range && product.price >= range.min && product.price < range.max;
        });
        if (!inRange) return false;
      }
      return true;
    });
  }, [selectedCategories, selectedSubCategories, selectedVehicleTypes, selectedBrands, selectedPriceRanges]);

  const toggle = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, value: T) => {
    setter(prev => prev.includes(value) ? prev.filter(v => v !== value) : [...prev, value]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSubCategories([]);
    setSelectedVehicleTypes([]);
    setSelectedBrands([]);
    setSelectedPriceRanges([]);
  };

  const hasFilters = selectedCategories.length > 0 || selectedSubCategories.length > 0 || selectedVehicleTypes.length > 0 || selectedBrands.length > 0 || selectedPriceRanges.length > 0;

  const allCategories: Category[] = ['engine', 'bumper', 'headlight', 'steering-wheel', 'brake-pad', 'tyre'];
  const allVehicleTypes: VehicleType[] = ['sedan', 'suv', 'truck', 'sports', 'universal'];
  const allBrands: Brand[] = ['toyota', 'honda', 'ford', 'bmw', 'universal'];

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
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              Auto Parts Store
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our full catalog of premium OEM & aftermarket auto parts.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex justify-between items-center">
            <p className="text-muted-foreground">{filteredProducts.length} parts</p>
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
            <div className="bg-card p-6 rounded-2xl glass-card sticky top-24 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold uppercase flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5" /> Filters
                </h3>
                {hasFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="w-4 h-4 mr-1" /> Clear
                  </Button>
                )}
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Category</h4>
                <div className="space-y-3">
                  {allCategories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <Checkbox
                        checked={selectedCategories.includes(cat)}
                        onCheckedChange={() => toggle(setSelectedCategories, cat)}
                      />
                      <span className="group-hover:text-flame transition-colors text-sm">
                        {categoryLabels[cat]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Subcategory Filter */}
              {selectedCategories.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Subcategory</h4>
                  <div className="space-y-3">
                    {selectedCategories.flatMap(cat =>
                      subCategories[cat].map(sub => (
                        <label key={sub.id} className="flex items-center gap-3 cursor-pointer group">
                          <Checkbox
                            checked={selectedSubCategories.includes(sub.id)}
                            onCheckedChange={() => toggle(setSelectedSubCategories, sub.id)}
                          />
                          <span className="group-hover:text-flame transition-colors text-sm">{sub.name}</span>
                        </label>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Vehicle Type Filter */}
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Vehicle Type</h4>
                <div className="space-y-3">
                  {allVehicleTypes.map(vt => (
                    <label key={vt} className="flex items-center gap-3 cursor-pointer group">
                      <Checkbox
                        checked={selectedVehicleTypes.includes(vt)}
                        onCheckedChange={() => toggle(setSelectedVehicleTypes, vt)}
                      />
                      <span className="group-hover:text-flame transition-colors text-sm">{vehicleTypeLabels[vt]}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Brand</h4>
                <div className="space-y-3">
                  {allBrands.map(b => (
                    <label key={b} className="flex items-center gap-3 cursor-pointer group">
                      <Checkbox
                        checked={selectedBrands.includes(b)}
                        onCheckedChange={() => toggle(setSelectedBrands, b)}
                      />
                      <span className="group-hover:text-flame transition-colors text-sm">{brandLabels[b]}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Price Range</h4>
                <div className="space-y-3">
                  {priceRanges.map(range => (
                    <label key={range.id} className="flex items-center gap-3 cursor-pointer group">
                      <Checkbox
                        checked={selectedPriceRanges.includes(range.id)}
                        onCheckedChange={() => toggle(setSelectedPriceRanges, range.id)}
                      />
                      <span className="group-hover:text-flame transition-colors text-sm">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="hidden lg:flex items-center justify-between mb-6">
              <p className="text-muted-foreground">{filteredProducts.length} parts found</p>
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
                <p className="text-4xl mb-4">🔍</p>
                <h3 className="text-xl font-semibold mb-2">No parts found</h3>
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

export default Shop;
