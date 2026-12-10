import Link from "next/link";

export default function PizzaCategories() {
  const categories = [
    {
      title: "Classic Pizzas",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      ),
    },
    {
      title: "Vegetarian Pizzas",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
    {
      title: "Meat Lovers",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>
      ),
    },
    {
      title: "Specialty Pizzas", // এখানে Pizza থেকে Pizzas করা হয়েছে
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: "Sides & Appetizers",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
        </svg>
      ),
    },
    {
      title: "Beverages & Desserts",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 4h6v2H9V4zm9 16H6V8h12v12z"/>
        </svg>
      ),
    },
  ];

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-12 flex flex-col items-center">
          {/* Top Badge */}
          <div className="flex items-center gap-2 bg-red-50 text-red-600 px-6 py-2.5 rounded-full mb-6 font-bold text-base shadow-sm">
            <span>🍕</span> Our Categories
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Explore Our <span className="text-red-600">Pizza Varieties</span>
          </h2>
          
          {/* Subtitle */}
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mb-4">
            Find your favorite category and enjoy the best taste!
          </p>
          
          {/* Underline Curve */}
          <div className="w-24 h-2 bg-red-600 rounded-full border-b-4 border-red-400"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative overflow-hidden group hover:-translate-y-1 transition duration-300"
            >
              {/* Bottom Wave Decoration inside Card */}
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-red-50 to-transparent z-0"></div>
              
              {/* Icon Circle */}
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-6 relative z-10">
                {cat.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-6 relative z-10">
                {cat.title}
              </h3>

              {/* Button - এখানে `&` চিহ্নটাকেও হ্যান্ডেল করা হয়েছে */}
              <Link 
                href={`/menu?category=${cat.title.toLowerCase().replace(/ /g, '-').replace(/&/g, 'and')}`}
                className="inline-flex items-center gap-2 bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-red-700 transition relative z-10"
              >
                View this Variety
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}