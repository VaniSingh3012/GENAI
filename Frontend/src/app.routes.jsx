import { createBrowserRouter } from "react-router";
import login from "./features/auth/pages/Register";


export const router = createBrowserRouter([
    
    {
        path: "/login",
        element:<login/>
    },
    {
        path: "/register",
        element:<Register/>
    }
])