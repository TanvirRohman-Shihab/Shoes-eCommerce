import './index.css'

import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root';
import Home from './Page/Home/Home';
import About from './Page/About/About';
import Contact from './Page/Contact/Contact';
import Shop from './Page/Shop/Shop';
import SingleProduct from './Componats/Singelproduct';



const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
       {
    path: "/",
    element: <Home></Home>,
  },
  {
    path: "/About",
    element: <About></About>,
  },
  {
    path: "/Shop",
    element: <Shop></Shop>,
  },
  {
    path: "/Contact",
    element: <Contact></Contact>,
  },
  {
    path: "/Shop/:id",
    element: <SingleProduct></SingleProduct>,
  },


    ]
  },

]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);

