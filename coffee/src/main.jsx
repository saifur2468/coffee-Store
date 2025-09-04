import * as React from "react";
import * as ReactDOM from "react-dom/client";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import Error from "./AllComponent/Error";
import App from "./App";
import Updatedcoffee from "./AllComponent/Updatedcoffee";
import Addcoffee from "./AllComponent/Addcoffee";

const router = createBrowserRouter([
  {
    path: "/",
    element:<App></App>,
    loader:() =>fetch('http://localhost:5000/coffee'),
    errorElement:<Error></Error>
  },
  {
   path:"Updatedcoffee/:id",
   element:<Updatedcoffee></Updatedcoffee>,
  loader:({params}) => fetch(`http://localhost:5000/coffee/${params.id}`),
   

},
  {
  path:"/Addcoffee",
  element:<Addcoffee></Addcoffee>
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);






























