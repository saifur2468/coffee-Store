import React from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router-dom';
import Updatedcoffee from './Updatedcoffee';
const ShowCoffeeCard = ({ coffee,coffees,setcoffess }) => {
  const { _id, name, chef, supplier, taste, category, details, photo } = coffee;

  const handleDelete = id => {
    console.log(id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        // Here you can call your API to delete the coffee by id
        // Swal.fire({
        //   title: "Deleted!",
        //   text: "Your coffee has been deleted.",
        //   icon: "success"
        // });
      fetch(`http://localhost:5000/coffee/${_id}`,{
        method:"DELETE"
      })
      .then(res=> res.json())
      .then(data =>{
        console.log(data);
        if(data.deletedCount > 0){
            Swal.fire(
           "Deleted!",
          "Your coffee has been deleted.",
            )
            const remaining = coffees.filter(cof => cof._id !== _id);
            setcoffess(remaining);
        }
      })
    


      }
    });
  }

  return (
    <div className="max-w-sm mx-auto my-4">
      <div className="card bg-base-100 shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl overflow-hidden">
        <figure className="h-64 overflow-hidden">
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold text-amber-700">{name}</h2>
          <p><span className="font-semibold">Chef:</span> {chef}</p>
          <p><span className="font-semibold">Supplier:</span> {supplier}</p>
          <p><span className="font-semibold">Taste:</span> {taste}</p>
          <p><span className="font-semibold">Category:</span> {category}</p>
          {details && <p className="text-gray-500 mt-2">{details}</p>}

          <div className="card-actions justify-end mt-4">
            <div className="join join-vertical lg:join-horizontal">
              <button className="btn btn-sm btn-outline btn-primary join-item hover:btn-accent transition">View</button>
              <Link to={`Updatedcoffee/${_id}`}>
              <button>Edit</button>
              </Link>
              <button 
                onClick={() => handleDelete(_id)} 
                className="btn btn-sm btn-outline btn-error join-item hover:btn-accent transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowCoffeeCard;
