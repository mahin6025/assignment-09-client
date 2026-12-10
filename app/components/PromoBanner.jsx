import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="w-full py-10 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Container */}
        <div className="w-full bg-[#F8F9FA] rounded-[2rem] flex flex-col md:flex-row items-center justify-between overflow-hidden shadow-sm border border-gray-100 p-8 md:p-12 lg:p-16 relative">
          
          {/* Left Side: Text Content */}
          <div className="w-full md:w-1/2 z-10 flex flex-col items-start">
            
            {/* Top Badge */}
            <div className="flex items-center gap-2 bg-red-50 text-red-700 px-4 py-1.5 rounded-full mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zm-9-1a2 2 0 0 1 4 0v1h-4V6zm9 13H5V9h14v10z"/>
              </svg>
              <span className="font-semibold text-sm">Pizza Delivery</span>
            </div>

            {/* Headings */}
            <div className="mb-6">
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-2 flex items-center gap-2">
                Craving <span className="text-red-600 relative">
                  Pizza?
                  {/* Asterisk Decoration */}
                  <span className="absolute -top-4 -right-4 text-red-500 text-3xl font-light">*</span>
                </span>
              </div>
              
              <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 flex items-center gap-3 mt-1">
                Get it 
                <span className="bg-red-600 text-white px-4 py-1 rounded-xl italic inline-block transform -rotate-2 shadow-md">
                  Delivered!
                </span>
              </div>
              {/* Underline Decoration */}
              <div className="w-32 h-1.5 bg-yellow-400 rounded-full mt-3 ml-36"></div>
            </div>

            {/* Subtitle */}
            <p className="text-gray-600 text-base md:text-lg mb-8 max-w-sm leading-relaxed">
              Order your favorite pizza now and get it delivered to your doorstep!
            </p>

            {/* CTA Button */}
            <Link 
              href="/menu"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-3.5 rounded-full font-bold text-lg hover:bg-red-700 transition duration-300 shadow-lg"
            >
              Order Now
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </Link>
          </div>

          {/* Right Side: Image */}
          <div className="w-full md:w-1/2 mt-10 md:mt-0 flex justify-center md:justify-end relative">
            <img 
              src="/icon.png" 
              alt="Pizza Delivery Rider" 
              className="w-full max-w-md lg:max-w-lg object-contain drop-shadow-2xl"
            />
          </div>
          
        </div>
      </div>
    </section>
  );
}