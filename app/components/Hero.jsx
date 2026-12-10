import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full bg-[#FDF8F5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Banner Section */}
        <div 
          className="relative w-full min-h-[400px] md:min-h-[500px] rounded-[2rem] overflow-hidden bg-cover bg-right bg-no-repeat flex flex-col justify-between"
          style={{ backgroundImage: "url('/bg.png')" }} 
          // নোট: যদি তোমার ফাইলের নাম bg.logo হয়, তবে url('/bg.logo') করে নিও।
        >
          {/* Overlay for left side text (optional, but helps readability if bg image is complex) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FDF8F5] via-[#FDF8F5]/80 to-transparent w-full md:w-3/4 lg:w-1/2"></div>

          {/* Top Left Text Content */}
          <div className="relative z-10 p-8 md:p-12 lg:p-16 max-w-lg mt-8">
            <h2 className="text-red-600 text-3xl md:text-4xl font-bold italic mb-1 font-serif">
              Better Pizza.
            </h2>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
              Happier You.
            </h1>
            <p className="text-gray-700 text-base md:text-lg mb-8 leading-relaxed">
              Order your favorite pizza from PizzaHub and get it delivered right to your door!
            </p>
            <Link 
              href="/menu"
              className="inline-flex items-center gap-2 bg-[#CC0000] text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition duration-300 shadow-md"
            >
              Order Now 
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom Features Section */}
        <div className="mt-8 bg-[#FFF3ED] rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 shadow-sm border border-orange-50">
          
          {/* Feature 1 */}
          <div className="flex items-center gap-4 border-r-0 sm:border-r border-gray-300 last:border-0 pr-0 sm:pr-4">
            <div className="text-[#CC0000]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-9-1a2 2 0 0 1 4 0v1h-4V6zm9 13H5V9h14v10z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Within 30 mins</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-center gap-4 border-r-0 sm:border-r border-gray-300 last:border-0 pr-0 sm:pr-4">
            <div className="text-[#CC0000]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Premium Quality</h3>
              <p className="text-sm text-gray-600">Fresh Ingredients</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-center gap-4 border-r-0 sm:border-r border-gray-300 last:border-0 pr-0 sm:pr-4">
            <div className="text-[#CC0000]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Secure Payment</h3>
              <p className="text-sm text-gray-600">Safe & Trusted</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-center gap-4">
            <div className="text-[#CC0000]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900">24/7 Support</h3>
              <p className="text-sm text-gray-600">Always Here</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}