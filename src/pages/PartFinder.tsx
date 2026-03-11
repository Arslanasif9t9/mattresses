import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, Category, VehicleType } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

interface Question {
  id: string;
  question: string;
  options: { label: string; value: string; emoji: string }[];
}

const questions: Question[] = [
  {
    id: 'vehicle-type',
    question: 'What type of vehicle do you drive?',
    options: [
      { label: 'Sedan', value: 'sedan', emoji: '🚗' },
      { label: 'SUV / Crossover', value: 'suv', emoji: '🚙' },
      { label: 'Truck / Pickup', value: 'truck', emoji: '🛻' },
      { label: 'Sports Car', value: 'sports', emoji: '🏎️' },
    ],
  },
  {
    id: 'part-type',
    question: 'What type of part are you looking for?',
    options: [
      { label: 'Engine & Performance', value: 'engine', emoji: '⚙️' },
      { label: 'Body & Bumpers', value: 'bumper', emoji: '🛡️' },
      { label: 'Lighting', value: 'headlight', emoji: '💡' },
      { label: 'Brakes & Safety', value: 'brake-pad', emoji: '🔧' },
    ],
  },
  {
    id: 'priority',
    question: 'What matters most to you?',
    options: [
      { label: 'Best Performance', value: 'performance', emoji: '🏁' },
      { label: 'Best Value', value: 'value', emoji: '💰' },
      { label: 'OEM Quality', value: 'oem', emoji: '✅' },
    ],
  },
  {
    id: 'budget',
    question: 'What is your budget range?',
    options: [
      { label: 'Under $100', value: 'low', emoji: '💵' },
      { label: '$100 - $500', value: 'mid', emoji: '💳' },
      { label: '$500+', value: 'high', emoji: '💎' },
    ],
  },
];

const PartFinder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const getRecommendations = () => {
    let filtered = [...products];
    if (answers['vehicle-type']) {
      filtered = filtered.filter(p => p.vehicleType === answers['vehicle-type'] || p.vehicleType === 'universal');
    }
    if (answers['part-type']) {
      filtered = filtered.filter(p => p.category === answers['part-type']);
    }
    if (answers['budget'] === 'low') filtered = filtered.filter(p => p.price < 100);
    else if (answers['budget'] === 'mid') filtered = filtered.filter(p => p.price >= 100 && p.price <= 500);
    else if (answers['budget'] === 'high') filtered = filtered.filter(p => p.price > 500);

    return filtered.slice(0, 3);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.span
              className="text-5xl mb-4 block"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🔧
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 uppercase">
              Part Finder
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Answer a few questions and we'll recommend the best parts for your vehicle.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-8">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Step {currentStep + 1} of {questions.length}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div className="h-full bg-flame" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-card p-8 rounded-3xl glass-card"
                >
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-8 text-center uppercase">
                    {questions[currentStep].question}
                  </h2>
                  <div className="grid gap-4">
                    {questions[currentStep].options.map((option) => (
                      <motion.button
                        key={option.value}
                        onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                        className={`p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-4 ${
                          answers[questions[currentStep].id] === option.value
                            ? 'border-flame bg-flame/10'
                            : 'border-border hover:border-flame/50'
                        }`}
                        whileHover={{ scale: 1.02, x: 10 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-4xl">{option.emoji}</span>
                        <span className="text-lg font-medium">{option.label}</span>
                      </motion.button>
                    ))}
                  </div>
                  {currentStep > 0 && (
                    <div className="mt-8 flex justify-start">
                      <Button variant="ghost" onClick={() => setCurrentStep(currentStep - 1)}>
                        <ArrowLeft className="w-4 h-4 mr-2" /> Previous
                      </Button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div key="results" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="text-center bg-card p-8 rounded-3xl glass-card">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
                  <Wrench className="w-16 h-16 text-flame mx-auto mb-4" />
                </motion.div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4 uppercase">
                  Recommended Parts
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto">
                  Based on your vehicle and preferences, here are our top picks.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {getRecommendations().map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" onClick={resetQuiz}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Start Over
                </Button>
                <Link to="/shop">
                  <Button className="bg-flame text-accent-foreground hover:bg-flame/90 uppercase font-display">
                    Browse All Parts <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default PartFinder;
