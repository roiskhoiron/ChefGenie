const testimonials = [
  {
    quote:
      "ChefGenie has completely changed how I cook. I never knew I could make such great meals with just what's in my fridge!",
    author: "Sarah J.",
    role: "Home Cook",
  },
  {
    quote:
      "The ingredient substitution feature is a lifesaver. No more mid-cooking trips to the grocery store!",
    author: "Mark T.",
    role: "Busy Parent",
  },
  {
    quote:
      "As a beginner, the step-by-step guidance gives me the confidence I need to try new recipes.",
    author: "Elena R.",
    role: "Student",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-16">
          Loved by <span className="text-orange-600">Home Chefs</span>{" "}
          everywhere
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-orange-50 p-8 rounded-2xl border border-orange-100 relative"
            >
              <div className="text-orange-600 mb-4">
                <svg
                  className="h-8 w-8 opacity-20"
                  fill="currentColor"
                  viewBox="0 0 32 32"
                >
                  <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                </svg>
              </div>
              <p className="text-gray-700 text-lg italic mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div>
                <div className="font-bold text-gray-900">{t.author}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
