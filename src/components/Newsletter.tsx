"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useScrollAnimation, useMicroInteraction, useLoadingAnimation } from "../hooks/useAnimations";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { ref, isInView } = useScrollAnimation(0.1, true);
  const microInteraction = useMicroInteraction();
  const loadingAnimation = useLoadingAnimation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setSubscribed(true);
    setIsLoading(false);
  };

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      className="py-24 bg-gray-900 overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl font-extrabold text-white sm:text-4xl"
            >
              Stay updated with{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-orange-500"
              >
                ChefGenie
              </motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 text-lg text-gray-400"
            >
              Get the latest recipes, AI tips, and app updates delivered
              straight to your inbox.
            </motion.p>
          </div>
          <div className="mt-10 lg:mt-0 lg:ml-8">
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-orange-600 text-white px-8 py-4 rounded-xl font-bold"
              >
                Thanks for subscribing! Check your inbox soon.
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="sm:flex"
              >
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-5 py-4 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 border-none rounded-xl sm:max-w-xs"
                />
                <div className="mt-3 rounded-xl shadow sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-orange-600 hover:bg-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      "Subscribe"
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-3 text-sm text-gray-500"
            >
              We care about your data. Read our{" "}
              <Link href="/privacy" className="underline cursor-pointer hover:text-orange-500 transition-colors">
                Privacy Policy
              </Link>
              .
            </motion.p>
          </div>
        </div>
      </div>

      {/* Abstract Background Element */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.15, 0.1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-0 left-0 -mb-20 -ml-20 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl"
      />
    </motion.section>
  );
};

export default Newsletter;
