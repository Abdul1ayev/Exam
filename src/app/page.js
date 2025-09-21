"use client"
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Leaf, 
  PiggyBank, 
  PieChart, 
  Recycle, 
  Smartphone, 
  CheckCircle, 
  HelpCircle,
  ArrowDown,
  ShoppingCart,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function MinimalSmartShopping() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const slides = [
    {
      id: 0,
      title: "Smart Shopping",
      subtitle: "Style, Savings & Sustainability",
      content: "How teens can shop smartly, save money, and help the planet at the same time.",
      bg: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center",
      icon: ShoppingCart,
      overlay: "bg-black/40"
    },
    {
      id: 1,
      title: "Why Shopping Matters",
      content: "Shopping is part of everyday life for teens. It influences our style, budget, and even the environment.",
      icon: ShoppingBag,
      bg: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-blue-900/50"
    },
    {
      id: 2,
      title: "Teen Shopping Habits",
      content: "Survey Results:\n• 60% shop online (fast & easy)\n• 25% shop in malls (fun & social)\n• 15% shop for eco-friendly products",
      icon: PieChart,
      bg: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-purple-900/50"
    },
    {
      id: 3,
      title: "Common Shopping Problems",
      content: "• Overspending beyond budget\n• Impulse buying decisions\n• Fast fashion waste\n• Online shopping disappointments",
      icon: HelpCircle,
      bg: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-red-900/50"
    },
    {
      id: 4,
      title: "How to Shop Smartly",
      content: "• Create a monthly budget\n• Compare prices across stores\n• Wait 24 hours before buying\n• Use discounts & coupons wisely",
      icon: PiggyBank,
      bg: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-green-900/50"
    },
    {
      id: 5,
      title: "Eco-Friendly Shopping",
      content: "• Buy second-hand clothing\n• Choose natural materials\n• Support sustainable brands\n• Upcycle old clothes creatively",
      icon: Leaf,
      bg: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-green-800/50"
    },
    {
      id: 6,
      title: "Technology & Shopping",
      content: "• Shopping comparison apps\n• Read online reviews carefully\n• Use price tracking tools\n• Secure digital payments",
      icon: Smartphone,
      bg: "https://www.newcastlesys.com/hubfs/.2024/Modern%20shopping.jpeg",
      overlay: "bg-indigo-900/50"
    },
    {
      id: 7,
      title: "Our Recommendations",
      content: "1. Plan before you buy\n2. Think before spending\n3. Choose quality over quantity\n4. Shop eco-friendly whenever possible",
      icon: CheckCircle,
      bg: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-teal-900/50"
    },
    {
      id: 8,
      title: "Conclusion",
      subtitle: "Smart Shopping Formula",
      content: "Save Money + Stay Stylish + Help the Planet",
      icon: Recycle,
      bg: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-emerald-900/50"
    },
    {
      id: 9,
      title: "Knowledge Check",
      subtitle: "Test What You've Learned",
      content: "Complete this quick quiz to reinforce your smart shopping knowledge",
      bg: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=1920&h=1080&fit=crop&crop=center",
      overlay: "bg-slate-900/60"
    }
  ];

  const quizQuestions = [
    {
      id: 1,
      question: "What is the most important smart shopping tip?",
      options: ["Make a budget", "Compare prices", "Wait before buying", "All of the above"]
    },
    {
      id: 2,
      question: "Where do you prefer to shop?",
      options: ["Online", "In-store", "Both equally", "I don't shop often"]
    },
    {
      id: 3,
      question: "How can teens reduce shopping waste?",
      options: ["Buy second-hand", "Choose quality items", "Upcycle clothes", "All of the above"]
    }
  ];

  const handleQuizAnswer = (questionId, answer) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Minimal Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-lg font-medium text-gray-800">Smart Shopping</div>
          <div className="flex items-center space-x-6">
            <div className="flex space-x-1">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-gray-800' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-600">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>
        </div>
      </nav>

      {/* Progress Line */}
      <div 
        className="fixed top-16 left-0 h-px bg-gray-800 z-40 transition-all duration-700" 
        style={{ width: `${(currentSlide / (slides.length - 1)) * 100}%` }}
      />

      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.section
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="min-h-screen relative overflow-hidden"
            style={{
              backgroundImage: `url(${currentSlideData.bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            {/* Overlay */}
            <div className={`absolute inset-0 ${currentSlideData.overlay}`} />
            
            {/* Content */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-6">
              <div className="max-w-4xl mx-auto text-center text-white">
                {/* Icon */}
                {IconComponent && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="flex justify-center mb-8"
                  >
                    <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                      <IconComponent className="w-12 h-12" />
                    </div>
                  </motion.div>
                )}
                
                {/* Title */}
                <motion.h1 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-5xl md:text-6xl font-light mb-4 tracking-wide"
                >
                  {currentSlideData.title}
                </motion.h1>
                
                {/* Subtitle */}
                {currentSlideData.subtitle && (
                  <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-xl md:text-2xl font-light mb-8 text-white/90"
                  >
                    {currentSlideData.subtitle}
                  </motion.h2>
                )}
                
                {/* Content */}
                {currentSlide === 9 ? (
                  <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-3xl mx-auto border border-white/20"
                  >
                    {quizQuestions.map((q, index) => (
                      <motion.div 
                        key={q.id} 
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                        className="mb-8 text-left"
                      >
                        <h3 className="text-lg font-medium mb-4">{q.question}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {q.options.map((option, i) => (
                            <button
                              key={i}
                              onClick={() => handleQuizAnswer(q.id, option)}
                              className={`py-3 px-5 rounded-lg text-sm font-medium transition-all border ${
                                quizAnswers[q.id] === option
                                  ? 'bg-white text-gray-800 border-white'
                                  : 'bg-white/10 border-white/30 hover:bg-white/20'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                    
                    <motion.button
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 1.0 }}
                      onClick={handleQuizSubmit}
                      disabled={Object.keys(quizAnswers).length !== quizQuestions.length}
                      className={`py-3 px-8 rounded-full font-medium transition-all ${
                        Object.keys(quizAnswers).length === quizQuestions.length
                          ? 'bg-white text-gray-800 hover:bg-gray-100'
                          : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                      }`}
                    >
                      {quizSubmitted ? '✓ Completed' : 'Submit Answers'}
                    </motion.button>
                    
                    {quizSubmitted && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-6 p-4 bg-green-500/20 rounded-lg border border-green-400/30"
                      >
                        <p className="text-sm">Thank you for participating! Apply these smart shopping principles in your daily life.</p>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="max-w-2xl mx-auto"
                  >
                    <p className="text-lg md:text-xl font-light leading-relaxed whitespace-pre-line">
                      {currentSlideData.content}
                    </p>
                  </motion.div>
                )}

                {/* Continue indicator */}
                {currentSlide !== slides.length - 1 && (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="mt-12"
                  >
                    <button 
                      onClick={nextSlide}
                      className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all group"
                    >
                      <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.section>
        </AnimatePresence>
      </main>

      <div className="fixed bottom-6 right-6 flex space-x-3">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-3 rounded-full backdrop-blur-sm border transition-all ${
            currentSlide === 0 
              ? 'bg-gray-500/50 border-gray-500/50 text-gray-400 cursor-not-allowed' 
              : 'bg-white/10 border-white/30 text-white hover:bg-white/20'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-3 rounded-full backdrop-blur-sm border transition-all ${
            currentSlide === slides.length - 1 
              ? 'bg-gray-500/50 border-gray-500/50 text-gray-400 cursor-not-allowed'
              : 'bg-white/10 border-white/30 text-white hover:bg-white/20'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}