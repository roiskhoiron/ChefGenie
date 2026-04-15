const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-base text-orange-600 font-semibold tracking-wide uppercase">
              About Us
            </h2>
            <p className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Mission to{" "}
              <span className="text-orange-600">Empower Home Chefs</span>
            </p>
            <p className="mt-6 text-lg text-gray-500 leading-relaxed">
              ChefGenie was founded by a team of foodies and tech enthusiasts
              who believe that everyone should be able to cook delicious,
              healthy meals at home without the stress of planning and
              ingredient management.
            </p>
            <p className="mt-4 text-lg text-gray-500 leading-relaxed">
              Our advanced AI kitchen companion is designed to learn your
              preferences, suggest recipes based on what you already have, and
              guide you through every step of the cooking process.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold text-orange-600">5M+</div>
                <div className="text-sm text-gray-500 uppercase font-medium mt-1 tracking-wider">
                  Recipes Created
                </div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600">100k+</div>
                <div className="text-sm text-gray-500 uppercase font-medium mt-1 tracking-wider">
                  Active Users
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-0">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 font-bold text-xl uppercase tracking-widest text-center px-8">
                  Startup Team & Kitchen Photo
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-medium italic">
                  &ldquo;We&apos;re building the future of the home kitchen, one recipe at a time.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
