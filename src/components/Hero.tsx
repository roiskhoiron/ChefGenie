"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useAnimations';

const Hero = () => {
  const { ref, isInView } = useScrollAnimation(0.1, true);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div
            className="z-10 relative"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Your <span className="text-orange-600">AI Kitchen Companion</span>{" "}
              is Here.
            </motion.h1>
            <motion.p
              className="mt-6 text-xl text-gray-600 max-w-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              ChefGenie helps you discover recipes, manage ingredients, and cook
              with confidence using advanced AI technology.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                href="#download"
                className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-700 focus:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all text-center"
                aria-label="Download ChefGenie app"
              >
                Download Now
              </Link>
              <Link
                href="#features"
                className="bg-white text-orange-600 border-2 border-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-50 focus:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all text-center"
                aria-label="Learn more about ChefGenie features"
              >
                Learn More
              </Link>
            </motion.div>

            <motion.div
              className="mt-8 flex items-center space-x-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
                  >
                    <div className="bg-orange-200 w-full h-full" />
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Join <span className="font-bold text-gray-900">10,000+</span>{" "}
                home chefs today
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-12 lg:mt-0 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <div className="relative mx-auto w-full max-w-md">
              <div className="aspect-[9/19] bg-gray-900 rounded-[3rem] p-4 shadow-2xl relative overflow-hidden border-8 border-gray-800">
                {/* Mock Phone Content */}
                <div className="bg-white h-full w-full rounded-[2rem] overflow-hidden relative">
                  <div className="bg-orange-600 h-20 flex items-end p-4">
                    <div className="text-white font-bold text-lg">
                      ChefGenie
                    </div>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="h-32 bg-gray-100 rounded-xl" />
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-100 rounded w-3/4" />
                      <div className="h-4 bg-gray-100 rounded w-full" />
                    </div>
                    <div className="h-24 bg-orange-50 rounded-xl border border-orange-100 p-3">
                      <div className="text-xs font-bold text-orange-600">
                        AI suggestion
                      </div>
                      <div className="h-2 bg-orange-200 rounded mt-2 w-full" />
                      <div className="h-2 bg-orange-200 rounded mt-1 w-3/4" />
                    </div>
                  </div>
                  {/* Floating Elements */}
                  <motion.div
                    className="absolute top-1/2 -right-12 bg-white p-3 rounded-lg shadow-lg border border-gray-100 hidden md:block"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <div className="flex items-center space-x-2">
                      <motion.div
                        className="h-2 w-2 rounded-full bg-green-500"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-xs font-medium">Recipe found!</span>
                    </div>
                  </motion.div>
                </div>
              </div>
              {/* Glow Effect */}
              <motion.div
                className="absolute -top-10 -left-10 w-64 h-64 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
