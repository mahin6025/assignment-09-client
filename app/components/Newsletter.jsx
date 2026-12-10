import Image from "next/image";

export default function Newsletter() {
  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Banner Container */}
        <div className="relative w-full bg-[#FFF9F9] rounded-[3rem] p-8 md:p-12 lg:p-16 flex flex-col-reverse md:flex-row items-center justify-between overflow-hidden">
          
          {/* Decorative bottom wave (optional simple css curve) */}
          <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-r from-red-600 to-red-400 rounded-b-[3rem] opacity-20"></div>

          {/* Left Side: Pizza Image */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-start mt-8 md:mt-0 relative z-10">
            <Image 
              src="/mic.png" 
              alt="Pizza with Megaphone" 
              width={350} 
              height={350} 
              className="object-contain drop-shadow-xl transform hover:scale-105 transition duration-500"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full md:w-2/3 flex flex-col items-center text-center md:items-start md:text-left relative z-10 md:pl-10">
            
            {/* Top Badge */}
            <div className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-1.5 rounded-full mb-4 font-semibold text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Stay Updated
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
              Get the Best <span className="text-red-600 italic">Pizza Deals!</span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mb-6">
              Subscribe to our newsletter and never miss out on exciting offers, discounts and more!
            </p>

            {/* Subscribe Form */}
          </div>
        </div>
      </div>
    </section>
  );
}