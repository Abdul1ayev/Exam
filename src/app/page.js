"use client"
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, 
  Globe, 
  Mountain, 
  Book, 
  Compass,
  HelpCircle,
  PiggyBank,
  Leaf,
  Smartphone,
  CheckCircle,
  Recycle,
  ShoppingBag,
  ShoppingCart,
  PieChart,
  ArrowDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function TravelExperienceSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
  {
    id: 0,
    title: "Smart Shopping",
    subtitle: "Balancing Style, Budget, and Responsibility",
    content: `Smart shopping is not just about buying things; it's a skill that combines financial awareness, personal style, and environmental responsibility. Teens often face the challenge of making choices in a world full of options and constant advertisements. Learning to navigate these choices helps develop decision-making skills and prepares young individuals for managing money wisely in the future.

By understanding the value of each purchase and the long-term effects of their spending habits, teens can avoid impulsive buying and unnecessary expenses. Smart shopping encourages a thoughtful approach, where needs and wants are evaluated critically, ensuring that every purchase adds meaningful value to their lifestyle.`,
    bg: "https://images.unsplash.com/photo-1605902711622-cfb43c4434a6?w=1920&h=1080&fit=crop&crop=center",
    icon: ShoppingCart,
    overlay: "bg-black/40"
  },
  {
    id: 1,
    title: "The Psychology Behind Shopping",
    content: `Shopping is deeply influenced by psychological factors. Teens may be swayed by peer pressure, social media trends, or the excitement of new products. Understanding these influences helps in making conscious choices rather than reacting emotionally to advertisements or promotions.

Being aware of cognitive biases like the scarcity effect (buying because it's "limited") or the allure of discounts enables teens to pause and reflect before purchasing. Developing this awareness fosters a mindset of intentionality, where purchases align with personal values rather than fleeting impulses.`,
    icon: ShoppingBag,    
    bg: "https://images.unsplash.com/photo-1612831455545-0b1dfb28e0c4?w=1920&h=1080&fit=crop&crop=center",
    overlay: "bg-blue-900/50"
  },
  {
    id: 2,
    title: "Spending Habits of Teens",
    content: `Modern teens engage with multiple shopping channels: online platforms, physical stores, and social marketplaces. While online shopping offers convenience and variety, it can also encourage impulse buying due to targeted ads and easy checkout processes. Visiting malls or local stores provides tangible experiences but may also lead to social comparison and unplanned spending.

Analyzing spending habits is crucial. Teens should track their expenses to identify patterns, understand where money goes, and discover areas for improvement. Developing a routine of reviewing purchases fosters financial literacy and empowers young consumers to prioritize meaningful spending over transient satisfaction.`,
    icon: PieChart,
        bg: "https://images.unsplash.com/photo-1581090700227-8d1c6e0c23d0?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-purple-900/50"
  },
  {
    id: 3,
    title: "Common Pitfalls and Challenges",
    content: `Many teens encounter challenges when shopping, including overspending, falling for impulse purchases, or succumbing to fast fashion trends that harm the environment. Additionally, online shopping can lead to disappointment if products do not meet expectations, which sometimes fosters wasteful returns and unnecessary clutter.

Recognizing these pitfalls early allows teens to develop coping strategies. Techniques such as setting spending limits, making shopping lists, or delaying purchases by 24 hours can prevent hasty decisions. Learning from these experiences builds resilience and encourages responsible consumer behavior.`,
    icon: HelpCircle,
        bg: "https://images.unsplash.com/photo-1590608897129-79dbd8d3e1a2?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-red-900/50"
  },
  {
    id: 4,
    title: "Strategies for Smart Shopping",
    content: `Effective strategies for smart shopping include careful planning, budgeting, and comparing products before purchasing. Teens can prioritize needs over wants, evaluate product longevity, and consider the environmental impact of their choices. Waiting a day before making a purchase can reduce impulse buying significantly.

Moreover, using digital tools like price trackers, coupon apps, and reviews can enhance decision-making. Smart shopping is a combination of rational thinking, research, and self-discipline, all of which contribute to financial literacy and long-term savings.`,
    icon: PiggyBank,
        bg: "https://images.unsplash.com/photo-1611599532604-9f9e7f1e61bb?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-green-900/50"
  },
  {
    id: 5,
    title: "Eco-Friendly Shopping",
    content: `Environmental awareness is an essential part of modern consumerism. Teens can make a significant difference by choosing sustainable products, buying second-hand clothing, or upcycling old items. This approach not only reduces waste but also encourages creativity and mindfulness in consumption.

Supporting brands that prioritize sustainability promotes ethical manufacturing and reduces the carbon footprint associated with fast fashion. Teens who embrace eco-friendly shopping habits become conscious consumers, understanding that every purchase carries social and environmental responsibility.`,
    icon: Leaf,
        bg: "https://images.unsplash.com/photo-1611599532604-9f9e7f1e61bb?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-green-800/50"
  },
  {
    id: 6,
    title: "Technology and Smart Shopping",
    content: `Technology transforms how teens shop, providing access to comparison apps, digital wallets, and product reviews. While this convenience is advantageous, it also requires discernment; not every online review or promotion is trustworthy. Learning to evaluate sources critically is key to making informed decisions.

Additionally, technology enables teens to track spending, create digital budgets, and find deals that align with their goals. Harnessing these tools effectively enhances financial literacy and encourages responsibility in both online and offline shopping experiences.`,
    icon: Smartphone,
        bg: "https://images.unsplash.com/photo-1591696331115-5b51a0a2c7a3?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-indigo-900/50"
  },
  {
    id: 7,
    title: "Guidelines for Thoughtful Consumers",
    content: `Thoughtful shopping combines planning, reflection, and conscious decision-making. Teens should ask themselves questions like: Do I really need this item? Will it last? Does it align with my values? These simple checks can prevent impulsive spending and promote meaningful purchases.

By integrating these guidelines into everyday shopping habits, teens develop skills that extend beyond finances. They cultivate self-discipline, critical thinking, and an appreciation for quality over quantity. Over time, this approach fosters both personal satisfaction and financial stability.`,
    icon: CheckCircle,
      bg: "https://images.unsplash.com/photo-1591696331115-5b51a0a2c7a3?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-teal-900/50"
  },
  {
    id: 8,
    title: "Conclusion: The Smart Shopping Formula",
    subtitle: "Save Money + Stay Stylish + Support Sustainability",
    content: `In conclusion, smart shopping is a balance of financial awareness, personal style, and social responsibility. Teens who master this balance can enjoy a fulfilling shopping experience without compromising their budget or values.

Remember, the key lies in planning, evaluating options, and making intentional choices. By practicing these habits consistently, teens not only become savvy consumers but also contribute positively to the environment and society.`,
    icon: Recycle,
        bg: "https://images.unsplash.com/photo-1591696331115-5b51a0a2c7a3?w=1920&h=1080&fit=crop&crop=center"
,
    overlay: "bg-emerald-900/50"
  },
  {
    id: 9,
    title: "Knowledge Check",
    subtitle: "Test What You've Learned",
    content: `Now that you’ve explored the principles of smart shopping, take a moment to reflect and test your understanding. The following quiz will help reinforce key lessons on budgeting, conscious consumption, and sustainable shopping habits. Think carefully and apply what you’ve learned from previous slides. Your goal is to internalize these practices so that everyday purchases become thoughtful and responsible decisions.`,
    overlay: "bg-slate-900/60"
  }
];


  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(currentSlide + 1);
  };
  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <div className="min-h-screen bg-gray-900 relative">
      {/* Navigation Dots */}
      <div className="fixed top-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-50">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentSlide === i ? "bg-white" : "bg-gray-500/50"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="min-h-screen flex items-center justify-center relative overflow-hidden"
          style={{
            backgroundImage: `url(${currentSlideData.bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className={`absolute inset-0 ${currentSlideData.overlay}`} />
          <div className="relative z-10 text-center text-white px-6 max-w-4xl">
            {IconComponent && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex justify-center mb-6"
              >
                <div className="p-4 rounded-full bg-white/10 border border-white/20">
                  <IconComponent className="w-12 h-12" />
                </div>
              </motion.div>
            )}
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-semibold mb-4"
            >
              {currentSlideData.title}
            </motion.h1>
            {currentSlideData.subtitle && (
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl md:text-2xl font-light mb-6 text-white/80"
              >
                {currentSlideData.subtitle}
              </motion.h2>
            )}
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl leading-relaxed whitespace-pre-line"
            >
              {currentSlideData.content}
            </motion.p>

           
          </div>
        </motion.section>
      </AnimatePresence>

      <div className="fixed mx-auto bottom-6 right-6 flex space-x-3 w-1/2 mr-[25]">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`p-3 rounded-full border transition-all ${
            currentSlide === 0
              ? "bg-gray-500/50 border-gray-500/50 text-gray-400 cursor-not-allowed"
              : "bg-white/10 border-white/30 text-white hover:bg-white/20"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`p-3 rounded-full border transition-all ${
            currentSlide === slides.length - 1
              ? "bg-gray-500/50 border-gray-500/50 text-gray-400 cursor-not-allowed"
              : "bg-white/10 border-white/30 text-white hover:bg-white/20"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
