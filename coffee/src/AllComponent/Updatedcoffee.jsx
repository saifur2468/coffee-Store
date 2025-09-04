import React from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import Swal from 'sweetalert2';

const Updatedcoffee = () => {
  const coffee = useLoaderData();
  const { _id, name, chef, supplier, taste, category, details, photo } = coffee;

  const handlecoffee = event => {
    event.preventDefault();

    const form = event.target;

    const updatedcoffee = {
      name: form.name.value,
      chef: form.chef.value,
      supplier: form.supplier.value,
      taste: form.taste.value,
      category: form.category.value,
      details: form.details.value,
      photo: form.photo.value,
    };

    console.log(updatedcoffee);

    fetch(`http://localhost:5000/coffee/${_id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedcoffee)
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.modifiedCount > 0) {
          Swal.fire({
            title: 'Success!',
            text: 'Coffee updated successfully',
            icon: 'success',
            confirmButtonText: 'Cool'
          });
        }
      })
    //   .catch(error => {
    //     console.error('Error:', error);
    //     Swal.fire({
    //       title: 'Error!',
    //       text: 'Something went wrong',
    //       icon: 'error',
    //       confirmButtonText: 'Ok'
    //     });
    //   });
  };

  return (
    <div>
      <Link to="/" className="text-2xl font-serif text-red-500 block text-center my-4">
        Back To Home
      </Link>

      <div className="bg-[#F4F3F0] min-h-screen flex justify-center items-center p-6">
        <div className="max-w-3xl w-full bg-white shadow-md rounded-lg p-10">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
            Update Coffee Details
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Update the information below and click submit to save changes.
          </p>

          <form onSubmit={handlecoffee} className="space-y-6">
            {/* First Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={name}
                  placeholder="Enter coffee name"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700">Chef</label>
                <input
                  type="text"
                  name="chef"
                  defaultValue={chef}
                  placeholder="Enter coffee chef"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium text-gray-700">Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  defaultValue={supplier}
                  placeholder="Enter coffee supplier"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700">Taste</label>
                <input
                  type="text"
                  name="taste"
                  defaultValue={taste}
                  placeholder="Enter coffee taste"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
            </div>

            {/* Third Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium text-gray-700">Category</label>
                <input
                  type="text"
                  name="category"
                  defaultValue={category}
                  placeholder="Enter coffee category"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium text-gray-700">Details</label>
                <input
                  type="text"
                  name="details"
                  defaultValue={details}
                  placeholder="Enter coffee details"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
                />
              </div>
            </div>

            {/* Photo */}
            <div>
              <label className="block mb-2 font-medium text-gray-700">Photo</label>
              <input
                type="text"
                name="photo"
                defaultValue={photo}
                placeholder="Enter photo URL"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brown-500"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#D2B48C] text-gray-800 font-semibold py-2 rounded-md hover:bg-[#b8966b] transition"
            >
              Update Coffee Information
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Updatedcoffee;
