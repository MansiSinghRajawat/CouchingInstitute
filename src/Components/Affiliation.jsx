import React from 'react'

const Affiliation = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif md:text-4xl font-bold text-center text-gray-900 mb-6">
        Our Affiliations
      </h1>
      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
        <img 
          src="iso.png" 
          alt="ISO Affiliation" 
          className="w-24 h-auto md:w-64 transition-transform duration-300 hover:scale-105" 
        />
        <img 
          src="nasscom.jpg" 
          alt="NASSCOM Affiliation" 
          className="w-24 h-auto md:w-64 transition-transform duration-300 hover:scale-105" 
        />
        <img 
          src="usdla.png" 
          alt="USDLA Affiliation" 
          className="w-24 h-auto md:w-64 transition-transform duration-300 hover:scale-105" 
        />
      </div>
    </div>
  )
}

export default Affiliation
