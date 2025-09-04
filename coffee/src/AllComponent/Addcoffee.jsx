// import React from 'react';
// import { Link } from 'react-router-dom';
// import Swal from 'sweetalert2'
// const Addcoffee = () => {

//     const handlecoffee = event => {
//         event.preventDefault();

//         const form = event.target;

//         const name = form.name.value;
//         const chef = form.chef.value;
//         const supplier = form.supplier.value;
//         const taste = form.taste.value;
//         const category = form.category.value;
//         const details = form.details.value;
//         const photo = form.photo.value;

//         const newcoffee = { name, chef, supplier, taste, category, details, photo };
//         console.log(newcoffee);

//         // এখানে চাইলে server এ পাঠাতে পারো
//         fetch("http://localhost:5000/coffee", {
//           method: "POST",
//           headers: {
//              "content-type": "application/json" 
//             },
//           body: JSON.stringify(newcoffee)
//         })
//         .then(res => res.json())
//         .then(data => console.log(data));
//         if (data.insertedId)
//             Swal.fire({
//   title: 'Success!',
//   text: 'user Add Successfully',
//   icon: 'Success',
//   confirmButtonText: 'Cool'
// })
//         }
    
//     };

//     return (
//         <div>
//             <Link to="/" className="text-5xl font-serif text-red-500">Back To Home</Link>

//             <div className="bg-[#F4F3F0] min-h-screen flex justify-center items-center p-6">
//                 <div className="max-w-3xl w-full bg-[#F4F3F0] shadow-md rounded-lg p-10">
//                     <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
//                         Add New Coffee
//                     </h2>
//                     <p className="text-center text-gray-600 mb-8">
//                         It is a long established fact that a reader will be distracted by the
//                         readable content of a page when looking at its layout.
//                     </p>

//                     <form onSubmit={handlecoffee} className="space-y-6">
//                         {/* First Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Name</label>
//                                 <input
//                                     type="text"
//                                     name="name"
//                                     placeholder="Enter coffee name"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Chef</label>
//                                 <input
//                                     type="text"
//                                     name="chef"
//                                     placeholder="Enter coffee chef"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                         </div>

//                         {/* Second Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Supplier</label>
//                                 <input
//                                     type="text"
//                                     name="supplier"
//                                     placeholder="Enter coffee supplier"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Taste</label>
//                                 <input
//                                     type="text"
//                                     name="taste"
//                                     placeholder="Enter coffee taste"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                         </div>

//                         {/* Third Row */}
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Category</label>
//                                 <input
//                                     type="text"
//                                     name="category"
//                                     placeholder="Enter coffee category"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block mb-2 font-medium text-gray-700">Details</label>
//                                 <input
//                                     type="text"
//                                     name="details"
//                                     placeholder="Enter coffee details"
//                                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                                 />
//                             </div>
//                         </div>

//                         {/* Photo */}
//                         <div>
//                             <label className="block mb-2 font-medium text-gray-700">Photo</label>
//                             <input
//                                 type="text"
//                                 name="photo"
//                                 placeholder="Enter photo URL"
//                                 className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
//                             />
//                         </div>

//                         {/* Submit Button */}
//                         <button
//                             type="submit"
//                             className="w-full bg-[#D2B48C] text-gray-800 font-semibold py-2 rounded-md hover:bg-[#b8966b] transition"
//                         >
//                             Add Coffee
//                         </button>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Addcoffee;










import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Addcoffee = () => {

    const handlecoffee = event => {
        event.preventDefault();

        const form = event.target;

        const name = form.name.value;
        const chef = form.chef.value;
        const supplier = form.supplier.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;

        const newcoffee = { name, chef, supplier, taste, category, details, photo };
        console.log(newcoffee);

        fetch("http://localhost:5000/coffee", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newcoffee)
        })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            if (data.insertedId) { // Correct spelling
                Swal.fire({
                    title: 'Success!',
                    text: 'Coffee added successfully',
                    icon: 'success',
                    confirmButtonText: 'Cool'
                });
                form.reset(); // Form reset after success
            }
        })
        .catch(error => {
            console.error('Error:', error);
            Swal.fire({
                title: 'Error!',
                text: 'Something went wrong',
                icon: 'error',
                confirmButtonText: 'Ok'
            });
        });
    };

    return (
        <div>
            <Link to="/" className="text-5xl font-serif text-red-500">Back To Home</Link>

            <div className="bg-[#F4F3F0] min-h-screen flex justify-center items-center p-6">
                <div className="max-w-3xl w-full bg-[#F4F3F0] shadow-md rounded-lg p-10">
                    <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
                        Add New Coffee
                    </h2>
                    <p className="text-center text-gray-600 mb-8">
                        It is a long established fact that a reader will be distracted by the
                        readable content of a page when looking at its layout.
                    </p>

                    <form onSubmit={handlecoffee} className="space-y-6">
                        {/* First Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Name</label>
                                <input type="text" name="name" placeholder="Enter coffee name"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Chef</label>
                                <input type="text" name="chef" placeholder="Enter coffee chef"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                        </div>

                        {/* Second Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Supplier</label>
                                <input type="text" name="supplier" placeholder="Enter coffee supplier"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Taste</label>
                                <input type="text" name="taste" placeholder="Enter coffee taste"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                        </div>

                        {/* Third Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Category</label>
                                <input type="text" name="category" placeholder="Enter coffee category"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                            <div>
                                <label className="block mb-2 font-medium text-gray-700">Details</label>
                                <input type="text" name="details" placeholder="Enter coffee details"
                                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                            </div>
                        </div>

                        {/* Photo */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">Photo</label>
                            <input type="text" name="photo" placeholder="Enter photo URL"
                                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"/>
                        </div>

                        {/* Submit Button */}
                        <button type="submit"
                            className="w-full bg-[#D2B48C] text-gray-800 font-semibold py-2 rounded-md hover:bg-[#b8966b] transition">
                            Add Coffee
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Addcoffee;

