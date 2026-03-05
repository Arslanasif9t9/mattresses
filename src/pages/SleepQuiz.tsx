import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, Category } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';

interface Question {
  id: string;
  question: string;
  options: { label: string; value: string; emoji: string }[];
}

const questions: Question[] = [
  {
    id: 'sleep-position',
    question: 'What is your primary sleep position?',
    options: [
      { label: 'Side Sleeper', value: 'side', emoji: '🛋️' },
      { label: 'Back Sleeper', value: 'back', emoji: '🛏️' },
      { label: 'Stomach Sleeper', value: 'stomach', emoji: '🛌' },
      { label: 'All Positions', value: 'all', emoji: '🔄' },
    ],
  },
  {
    id: 'body-type',
    question: 'What is your body type?',
    options: [
      { label: 'Petite (Under 130 lbs)', value: 'petite', emoji: '🪶' },
      { label: 'Average (130-200 lbs)', value: 'average', emoji: '⚖️' },
      { label: 'Plus (Over 200 lbs)', value: 'plus', emoji: '💪' },
    ],
  },
  {
    id: 'pain',
    question: 'Do you experience any pain while sleeping?',
    options: [
      { label: 'Back Pain', value: 'back-pain', emoji: '🩹' },
      { label: 'Hip/Shoulder Pain', value: 'joint-pain', emoji: '🦴' },
      { label: 'No Pain', value: 'no-pain', emoji: '✨' },
    ],
  },
  {
    id: 'temperature',
    question: 'Do you sleep hot or cold?',
    options: [
      { label: 'I sleep hot', value: 'hot', emoji: '🔥' },
      { label: 'I sleep cold', value: 'cold', emoji: '❄️' },
      { label: 'I sleep neutral', value: 'neutral', emoji: '🌡️' },
    ],
  },
  {
    id: 'preference',
    question: 'What mattress feel do you prefer?',
    options: [
      { label: 'Soft & Plush', value: 'soft', emoji: '☁️' },
      { label: 'Medium Comfort', value: 'medium', emoji: '🌙' },
      { label: 'Firm & Supportive', value: 'firm', emoji: '🏔️' },
      { label: 'Not Sure', value: 'unsure', emoji: '🤔' },
    ],
  },
];

const SleepQuiz = () => {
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
    let recommendedCategory: Category = 'medium';
    
    // Simple recommendation logic
    if (answers['preference'] === 'soft' || answers['sleep-position'] === 'side') {
      recommendedCategory = 'soft';
    } else if (answers['preference'] === 'firm' || answers['pain'] === 'back-pain') {
      recommendedCategory = 'extra-firm';
    }
    
    return products
      .filter(p => p.type === 'mattress' && p.category === recommendedCategory)
      .slice(0, 3);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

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
            <motion.span
              className="text-5xl mb-4 block"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🛏️
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Find Your Perfect Mattress
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Answer a few questions and we'll recommend the ideal mattress for your sleep style.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Question {currentStep + 1} of {questions.length}</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="bg-card p-8 rounded-3xl glass-card"
                >
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8 text-center">
                    {questions[currentStep].question}
                  </h2>

                  <div className="grid gap-4">
                    {questions[currentStep].options.map((option) => (
                      <motion.button
                        key={option.value}
                        onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                        className={`p-6 rounded-2xl border-2 text-left transition-all flex items-center gap-4 ${
                          answers[questions[currentStep].id] === option.value
                            ? 'border-gold bg-gold/10'
                            : 'border-border hover:border-gold/50'
                        }`}
                        whileHover={{ scale: 1.02, x: 10 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-4xl">{option.emoji}</span>
                        <span className="text-lg font-medium">{option.label}</span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Navigation */}
                  {currentStep > 0 && (
                    <div className="mt-8 flex justify-start">
                      <Button
                        variant="ghost"
                        onClick={() => setCurrentStep(currentStep - 1)}
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Previous
                      </Button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Results Header */}
              <div className="text-center bg-card p-8 rounded-3xl glass-card">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <Sparkles className="w-16 h-16 text-gold mx-auto mb-4" />
                </motion.div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
                  Your Perfect Match!
                </h2>
                <p className="text-muted-foreground max-w-lg mx-auto">
                  Based on your answers, we recommend these mattresses for the best sleep experience.
                </p>
              </div>

              {/* Recommended Products */}
              <div className="grid md:grid-cols-3 gap-6">
                {getRecommendations().map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" onClick={resetQuiz}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Retake Quiz
                </Button>
                <Link to="/mattresses">
                  <Button className="bg-gold text-midnight hover:bg-gold/90">
                    View All Mattresses
                    <ArrowRight className="w-4 h-4 ml-2" />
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

export default SleepQuiz;
