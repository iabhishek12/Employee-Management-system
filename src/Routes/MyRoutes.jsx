import { createBrowserRouter } from "react-router-dom";
import MainLayput from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import Contact from "../Pages/Contact";
import Services from "../Pages/Services";
import Register from "../Components/Authcomponent/Register";
import ResetPassword from "../Components/Authcomponent/ResetPassword";
import OtpValidation from "../Components/Authcomponent/OtpValidation";
import NewPassword from "../Components/Authcomponent/NewPassword";
import AllUsers from "../Components/AdminComponent/AllUsers";
import PublicRoutes from "./PublicRoutes";
import Login from "../Components/Authcomponent/Login";

let myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <MainLayput />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/login",
        element: <PublicRoutes>
          <Login/>
        </PublicRoutes>,
      },
      {
        path: "/register",
        element:<PublicRoutes><Register /></PublicRoutes> ,
      },
      {
        path: "/forget_password",
        element: <ResetPassword />,
      },
      {
        path: "otp_validation",
        element: <OtpValidation />,
      },
      {
        path: "new_password",
        element: <NewPassword />,
      },
      {
        path: "/admin",
        element: <AllUsers />,
      },
    ],
  },
]);
export default myRoutes;
