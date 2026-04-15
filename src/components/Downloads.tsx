'use client';

import { useEffect, useState } from 'react';

const Downloads = () => {
  const [platform, setPlatform] = useState<'ios' | 'android' | 'other' | null>(null);

  useEffect(() => {
    const userAgent = navigator.userAgent.toLowerCase();
    if (/iphone|ipad|ipod/.test(userAgent)) {
      setPlatform('ios');
    } else if (/android/.test(userAgent)) {
      setPlatform('android');
    } else {
      setPlatform('other');
    }
  }, []);

  return (
    <section id="download" className="py-24 bg-orange-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Ready to transform your kitchen?
        </h2>
        <p className="mt-4 text-xl text-orange-100 max-w-2xl mx-auto">
          Download ChefGenie today and start cooking like a pro with your personal AI kitchen companion.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
          {/* App Store Badge Placeholder */}
          <a
            href="https://apps.apple.com/app/chefgenie"
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-black text-white px-8 py-3 rounded-xl flex items-center space-x-3 transition-all border ${platform === 'ios' ? 'ring-4 ring-orange-300 border-white scale-105' : 'border-gray-800 hover:bg-gray-900'}`}
          >
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.96.95-2.04 1.72-3.18 1.72-1.13 0-1.57-.68-2.93-.68-1.35 0-1.87.66-2.92.68-1.15.02-2.18-.75-3.15-1.72-1.98-1.98-3.04-5.63-3.04-8.77 0-3.37 1.95-5.18 3.8-5.18 1.05 0 2.02.66 2.75.66.73 0 1.9-.78 3.2-.68 1.35.1 2.53.63 3.3 1.63-2.65 1.5-2.18 5.15.5 6.3-.7 1.75-1.58 3.48-3.33 5.04zm-3.52-16.14c.75-.9 1.25-2.16 1.1-3.41-1.1.05-2.43.73-3.21 1.63-.7.83-1.3 2.08-1.15 3.3 1.22.1 2.52-.62 3.26-1.52z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase font-semibold opacity-80">Download on the</div>
              <div className="text-lg font-bold leading-tight">App Store</div>
            </div>
          </a>

          {/* Google Play Badge Placeholder */}
          <a
            href="https://play.google.com/store/apps/details?id=com.chefgenie"
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-black text-white px-8 py-3 rounded-xl flex items-center space-x-3 transition-all border ${platform === 'android' ? 'ring-4 ring-orange-300 border-white scale-105' : 'border-gray-800 hover:bg-gray-900'}`}
          >
            <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 20.5V3.5C3 2.9 3.5 2.5 4 2.5C4.2 2.5 4.3 2.5 4.5 2.6L18.5 11.1C19.1 11.4 19.3 12.1 19 12.7C18.9 12.9 18.7 13 18.5 13.1L4.5 21.6C4 21.9 3.4 21.7 3.1 21.2C3 21 3 20.8 3 20.5ZM17 12L5 4.7V19.3L17 12Z" />
            </svg>
            <div className="text-left">
              <div className="text-[10px] uppercase font-semibold opacity-80">Get it on</div>
              <div className="text-lg font-bold leading-tight">Google Play</div>
            </div>
          </a>
        </div>

        <div className="mt-16 flex flex-col items-center">
          <div className="bg-white p-4 rounded-2xl shadow-xl mb-4">
            {/* QR Code Placeholder */}
            <div className="h-32 w-32 bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
              <span className="text-[10px] text-gray-400 font-bold uppercase">
                QR Code
              </span>
            </div>
          </div>
          <p className="text-orange-100 text-sm">
            Scan to download directly to your mobile device
          </p>
        </div>
      </div>
    </section>
  );
};

export default Downloads;
