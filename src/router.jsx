import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Cardest from "./pages/Cardest";
import Conatct from "./pages/Conatct";
import Reviews from "./pages/Reviews";


export const myRouter = createBrowserRouter([
    {
        path: '/',
        element: <Home/>
    },
    {
        path:'/about',
        element: <About/>
    },
    {
        path: '/aboutcard/:id',
        element: <Cardest/>
    },
    {
        path: '/contact',
        element: <Conatct/>
    },
    {
        path: '/Reviews',
        element: <Reviews/>
    },

])