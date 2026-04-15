import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold text-orange-600">
              ChefGenie
            </Link>
            <p className="mt-4 text-gray-500 max-w-xs">
              Your AI kitchen companion. Making cooking easier, smarter, and
              more fun for everyone.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
              Product
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  href="#features"
                  className="text-base text-gray-500 hover:text-orange-600 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="#download"
                  className="text-base text-gray-500 hover:text-orange-600 transition-colors"
                >
                  Download
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase">
              Legal
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link
                  href="/privacy"
                  className="text-base text-gray-500 hover:text-orange-600 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-base text-gray-500 hover:text-orange-600 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-gray-400">
            &copy; {currentYear} ChefGenie. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            {/* Social links placeholder */}
            <span className="text-gray-400 hover:text-orange-600 cursor-pointer">
              Twitter
            </span>
            <span className="text-gray-400 hover:text-orange-600 cursor-pointer">
              Instagram
            </span>
            <span className="text-gray-400 hover:text-orange-600 cursor-pointer">
              Facebook
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
