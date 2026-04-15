"use client";

import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <section className="py-24 bg-gray-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Stay updated with{" "}
              <span className="text-orange-500">ChefGenie</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              Get the latest recipes, AI tips, and app updates delivered
              straight to your inbox.
            </p>
          </div>
          <div className="mt-10 lg:mt-0 lg:ml-8">
            {subscribed ? (
              <div className="bg-orange-600 text-white px-8 py-4 rounded-xl font-bold">
                Thanks for subscribing! Check your inbox soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="sm:flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-5 py-4 placeholder-gray-500 focus:ring-2 focus:ring-orange-500 border-none rounded-xl sm:max-w-xs"
                />
                <div className="mt-3 rounded-xl shadow sm:mt-0 sm:ml-3 sm:flex-shrink-0">
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-orange-600 hover:bg-orange-700 transition-all"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            )}
            <p className="mt-3 text-sm text-gray-500">
              We care about your data. Read our{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-64 w-64 rounded-full bg-orange-600/10 blur-3xl" />
    </section>
  );
};

export default Newsletter;
