import React from 'react';
import bg from "../assets/images/more/3.png"
const Hero = () => {
    return (
        <div>
            <div
      className="relative bg-cover bg-center min-h-screen flex items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Overlay effect for better text visibility */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10  mx-auto text-center text-white px-6">
        <h1 className="text-5xl font-bold mb-6">
          Would you like a Cup of Delicious Coffee?
        </h1>
        <p className="py-4 text-lg">
          It's coffee time - Sip &amp; Savor - Relaxation in every sip! 
          Get the nostalgia back!! Your companion of every moment!!! 
          Enjoy the beautiful moments and make them memorable.
        </p>
        <button className="bg-yellow-600 hover:bg-yellow-700 px-6 py-3 rounded-lg font-semibold shadow-lg transition">
          Learn More
        </button>
       
      </div>

      
    </div>



        </div>
    );
};

export default Hero;