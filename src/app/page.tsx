import Image from 'next/image';
// Remove 'import Head from 'next/head';'

// Add metadata export for the App Router
export const metadata = {
  title: 'STK Industries - Your Global Partner | Coming Soon',
  description: 'STK Industries: Your Global Partner in Importing, Exporting, Buying, and Selling Quality Goods. Building Tomorrow\'s Commerce, Today.',
};


export default function Home() {
  return (
    // No <></> needed now that Head is removed
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-indigo-950 text-white flex flex-col items-center justify-center p-6 sm:p-8 md:p-12 font-poppins relative overflow-hidden">

      {/* Background Gradients/Shapes for visual interest */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Main Content Container - ensuring it stays on top */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-5xl">

        <header className="text-center mb-16 px-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-300 drop-shadow-lg leading-tight mb-4 animate-fadeInDown">
            STK Industries
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl font-light text-blue-100 leading-relaxed max-w-3xl mx-auto opacity-0 animate-fadeInUp animation-delay-500">
            Your Global Partner in Importing, Exporting, Buying, and Selling Quality Goods.
          </p>
        </header>

        <main className="text-center max-w-4xl mx-auto px-4">
          <div className="bg-white bg-opacity-10 p-8 sm:p-12 rounded-2xl shadow-3xl backdrop-filter backdrop-blur-lg border border-gray-700 transform hover:scale-105 transition-all duration-300 ease-in-out opacity-0 animate-fadeInUp animation-delay-1000">
            <h2 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-500 mb-6 leading-tight">
              Building Tomorrow's Commerce, Today.
            </h2>
            <p className="text-base sm:text-lg text-gray-200 mb-8 leading-relaxed">
              We are meticulously crafting an exceptional online experience to serve your
              business needs efficiently and effectively. Our forthcoming platform promises to be your premier
              hub for secure and seamless global trade.
            </p>
            <p className="text-lg sm:text-xl font-semibold text-yellow-300 mb-6">
              Connect with us soon for our grand launch and revolutionize your trade experience!
            </p>
          </div>

          <div className="mt-16 opacity-0 animate-fadeInUp animation-delay-1500">
            <Image
              src="/logo.png"
              alt="STK Industries - Your Global Partner Logo"
              width={700}
              height={394}
              className="rounded-xl shadow-2xl border border-gray-700 transform hover:rotate-1 transition-transform duration-300 ease-in-out"
              priority
            />
          </div>
        </main>

        <footer className="mt-20 text-center text-gray-400 text-sm px-4">
          <p>&copy; {new Date().getFullYear()} STK Industries. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}