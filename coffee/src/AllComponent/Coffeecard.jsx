
import { useLoaderData} from 'react-router-dom';
import React, { useState } from "react";

import Showcoffeecard from './Showcoffeecard';


const Coffeecard = () => {
    const loadcoffees = useLoaderData();
    const [coffees,setCoffes] = useState( loadcoffees);
    return (
        <div className='m-20'>
            <h1>Hot coffee{coffees.length}</h1>
          <div className='grid md:grid-cols-2 gap-5'>
             {
            coffees.map(coffee=><Showcoffeecard
            key={coffee.id}coffee={coffee}coffees={coffees}setCoffes={setCoffes}></Showcoffeecard>)
           }
          </div>
        </div>
    );
};

export default Coffeecard;