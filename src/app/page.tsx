import Image from 'next/image';
import { Metadata } from 'next';

// Metadata for SEO (App Router method)
export const metadata: Metadata = {
  title: 'STK Industries - Your Global Partner in Trade | Coming Soon',
  description: 'STK Industries: Your premier destination for seamless global importing, exporting, buying, and selling of quality goods. Building connections, delivering value.',
  keywords: ['STK Industries', 'import', 'export', 'global trade', 'e-commerce', 'coming soon', 'trading', 'wholesale', 'international business'],
  openGraph: {
    title: 'STK Industries - Your Global Partner in Trade | Coming Soon',
    description: 'STK Industries: Your premier destination for seamless global importing, exporting, buying, and selling of quality goods. Building connections, delivering value.',
    url: 'https://stkindustries.com', // Replace with your actual domain
    siteName: 'STK Industries',
    images: [
      {
        url: 'https://stkindustries.com/og-image.png', // We'll create this below
        width: 1200,
        height: 630,
        alt: 'STK Industries Global Trade',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STK Industries - Your Global Partner in Trade | Coming Soon',
    description: 'STK Industries: Your premier destination for seamless global importing, exporting, buying, and selling of quality goods. Building connections, delivering value.',
    creator: '@STK_Industries', // If you have a Twitter handle
    images: ['https://stkindustries.com/og-image.png'],
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans antialiased">
      {/* Navbar Placeholder */}
      <nav className="w-full bg-white shadow-sm py-4 px-6 md:px-12 lg:px-24 flex justify-between items-center z-20">
        <div className="flex items-center">
          <Image src="/stk-logo-simple.png" alt="STK Industries Logo" width={40} height={40} className="mr-3" />
          <span className="text-2xl font-extrabold text-blue-800 tracking-wide">STK Industries</span>
        </div>
        {/* Navigation links could go here, e.g., <a href="#" className="ml-8 text-gray-600 hover:text-blue-600">About</a> */}
      </nav>

      {/* Hero Section */}
      <section className="relative flex-grow flex items-center justify-center py-16 md:py-24 lg:py-32 bg-gradient-to-br from-blue-700 to-indigo-800 text-white overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1440 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="150" r="120" fill="url(#paint0_linear_299_2)" className="animate-pulse-slow" />
            <circle cx="1200" cy="400" r="180" fill="url(#paint1_linear_299_2)" className="animate-pulse-slow animation-delay-1000" />
            <circle cx="700" cy="50" r="90" fill="url(#paint2_linear_299_2)" className="animate-pulse-slow animation-delay-2000" />
            <circle cx="400" cy="500" r="100" fill="url(#paint3_linear_299_2)" className="animate-pulse-slow animation-delay-3000" />
            <defs>
              <linearGradient id="paint0_linear_299_2" x1="200" y1="30" x2="200" y2="270" gradientUnits="userSpaceOnUse">
                <stop stopColor="#6EE7B7"/>
                <stop offset="1" stopColor="#3B82F6"/>
              </linearGradient>
              <linearGradient id="paint1_linear_299_2" x1="1200" y1="220" x2="1200" y2="580" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9333EA"/>
                <stop offset="1" stopColor="#EC4899"/>
              </linearGradient>
              <linearGradient id="paint2_linear_299_2" x1="700" y1="-40" x2="700" y2="140" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047"/>
                <stop offset="1" stopColor="#FACC15"/>
              </linearGradient>
               <linearGradient id="paint3_linear_299_2" x1="400" y1="400" x2="400" y2="600" gradientUnits="userSpaceOnUse">
                <stop stopColor="#A78BFA"/>
                <stop offset="1" stopColor="#818CF8"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 animate-fadeInUp">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight text-white drop-shadow-md">
            STK Industries: Your Global Partner in Trade
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connecting markets, simplifying logistics, and empowering businesses worldwide through seamless importing, exporting, buying, and selling of quality goods.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#" className="px-8 py-3 bg-white text-blue-700 font-bold rounded-full shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105">
              Explore Services
            </a>
            <a href="#" className="px-8 py-3 border-2 border-white text-white font-bold rounded-full shadow-lg hover:bg-white hover:text-blue-700 transition duration-300 transform hover:scale-105">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Image / USP Section (Placeholder) */}
      <section className="bg-white py-16 md:py-24 text-center px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fadeInLeft">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 leading-snug">
              Building Bridges for Global Commerce
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              At STK Industries, we leverage extensive networks and deep market insights to facilitate efficient and reliable trade. From sourcing to delivery, we handle the complexities so you can focus on growth.
            </p>
            <ul className="text-left text-gray-700 space-y-3 text-base md:text-lg pl-5 list-disc list-inside">
              <li>Efficient Sourcing & Procurement</li>
              <li>Streamlined Export & Import Logistics</li>
              <li>Quality Assurance & Inspection</li>
              <li>Global Market Access</li>
            </ul>
          </div>
          <div className="flex justify-center items-center animate-fadeInRight">
            <Image
              src="/logo.png" // New image for this section
              alt="Global Trade Network by STK Industries"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl border border-gray-100"
              priority
            />
          </div>
        </div>
      </section>

      {/* Call to Action / Footer */}
      <footer className="bg-gray-800 text-white py-12 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-4">Ready to Expand Your Reach?</h3>
          <p className="text-lg text-gray-300 mb-8">
            Our full platform is launching soon to offer you unparalleled trading capabilities. Get in touch to discuss your immediate needs.
          </p>
          <a href="#" className="px-10 py-4 bg-teal-500 text-white font-bold rounded-full text-lg shadow-xl hover:bg-teal-600 transition duration-300 transform hover:scale-105">
            Get Started Today
          </a>
          <p className="mt-12 text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} STK Industries. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}