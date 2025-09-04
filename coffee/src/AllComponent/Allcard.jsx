import React from 'react';
import cup from "../assets/images/cups/Rectangle 10.png"
import cupw from "../assets/images/cups/Rectangle 9.png"
import cupe from "../assets/images/cups/Rectangle 11.png"
import cupr from "../assets/images/cups/Rectangle 12.png"
import cupt from "../assets/images/cups/Rectangle 13.png"
import cupy from "../assets/images/cups/Rectangle 14.png"
import cupu from "../assets/images/cups/Rectangle 15.png"
import cupi from "../assets/images/cups/Rectangle 16.png"
const Allcard = () => {
    return (
        <div>
            <h1 class=" text-center text-5xl  text-cyan-500 mt-5">All Cup </h1>
             <div className="bg-gray-100 p-10 flex justify-center mt-10">
            <div className="grid grid-cols-3 gap-10 "> 
                {[cup, cupw, cupe, cupr, cupt, cupy, cupu, cupi].map((imgSrc, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col items-center justify-center w-[312px] h-[350px] p-5">
                        <img src={imgSrc} alt={`Card ${index + 1}`} className="w-[312px] h-[200px] object-cover rounded-md mb-4" />
                        <h1 className="text-lg font-semibold mb-2 text-gray-800">Card {index + 1}</h1>
                        <p className="text-gray-600 text-sm text-center">Description for Card {index + 1}</p>
                    </div>
                ))}
            </div>
        </div>
        </div>
    );
};

export default Allcard;