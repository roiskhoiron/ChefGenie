import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="z-10 relative">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Your <span className="text-orange-600">AI Kitchen Companion</span>{" "}
              is Here.
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-lg">
              ChefGenie helps you discover recipes, manage ingredients, and cook
              with confidence using advanced AI technology.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="#download"
                className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-700 transition-all text-center"
              >
                Download Now
              </Link>
              <Link
                href="#features"
                className="bg-white text-orange-600 border-2 border-orange-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-orange-50 transition-all text-center"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-8 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden"
                  >
                    <div className="bg-orange-200 w-full h-full" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500">
                Join <span className="font-bold text-gray-900">10,000+</span>{" "}
                home chefs today
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-0 relative">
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
                  <div className="absolute top-1/2 -right-12 bg-white p-3 rounded-lg shadow-lg border border-gray-100 hidden md:block">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <span className="text-xs font-medium">Recipe found!</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Glow Effect */}
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
