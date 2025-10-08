import { createBrowserRouter } from "react-router-dom";
import MainLayput from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import Services from "../Pages/Services";
import Register from "../Components/Authcomponent/Register";
import Login from "../Components/Authcomponent/Login";
import ResetPassword from "../Components/Authcomponent/ResetPassword";
import OtpValidation from "../Components/Authcomponent/OtpValidation";

let myRoutes=createBrowserRouter([{
path:"/",
element:<MainLayput/>,
children:[
  {
index:true,
element:<Home/>
  },
  {
    path:"/contact",
    element:<Contact/>
  },
  {
    path:"/services",
    element:<Services/>
  },
  {
    path:"/login",
    element:<Login/>
  },
   {
    path:"/register",
    element:<Register/>
  },
  {

    path:"/forget_password",
    element:<ResetPassword/>
  },
  {
    path:"otp_validation",
    element:<OtpValidation/>,
  },
]

}])
export default myRoutes;