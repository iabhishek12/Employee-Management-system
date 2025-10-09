// import axios from "axios";
// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { NavLink } from "react-router-dom";
// const Login = () => {
//   let initaialstate = {
//     email: "",
//     password: "",
//   };
//   const [loginData, setloginData] = useState(initaialstate);
//   const [logindataFromdb, setlogindataFromdb] = useState(null);
//   let { email, password } = loginData;

//   let handleinputchange = (e) => {
//     let name = e.target.name;
//     let value = e.target.value;
//     setloginData({ ...loginData, [name]: value });
//   };

//   let handlesubmit = async (e) => {
//     e.preventDefault();
//     try {
//       let { data } = await axios.get("http://localhost:5000/users");
//       setlogindataFromdb(
//         data?.filter((elm, ind) => {
//           return elm.email == loginData.email;
//         })
//       );
//       if (logindataFromdb[0]?.email == email && logindataFromdb[0]?.password) {
//         toast.success("login sucess");
//       }
//     } catch (error) {
//       toast.error(error?.message);
//     }
//     console.log(loginData);
//   };
//   return (
//     <section className="h-[90vh] w-[100vw] flex justify-center items-center ">
//       <article className="h-[450px] w-[400px] bg-white rounder-md shadow-md rounded-lg flex flex-col justify-center">
//         <header>
//           <h1 className="text-[20px] font-semibold text-center">Login</h1>
//         </header>
//         <main>
//           <form
//             action=""
//             className="flex flex-col px-6 py-4.5 gap-2"
//             onSubmit={handlesubmit}
//           >
//             <div className="flex flex-col gap-2 ">
//               <label htmlFor="Username">Email</label>
//               <input
//                 type="email"
//                 className="border-2 border-[#eee] outline-0 rounded p-2"
//                 onChange={handleinputchange}
//                 name="email"
//                 value={email}
//               />
//             </div>
//             <div className="flex flex-col gap-2">
//               <label htmlFor="Username">Password</label>
//               <input
//                 type="password"
//                 className="border-2 border-[#eee] outline-0 rounded p-2"
//                 onChange={handleinputchange}
//                 name="password"
//                 value={password}
//               />
//             </div>
//           </form>
//           <div className="px-5">
//             <button className="w-[100%] border-2 border-[#eee] p-2 rounded-full text-md font-semibold btn cursor-pointer">
//               Login
//             </button>
//           </div>
//         </main>
//         <footer className="m-3 cursor-pointer">
//           <NavLink to={"/register"}>Don't have an account ?</NavLink>
//           <NavLink to={"/Forget_password"} className={"text-red-400"}>
//             forget password
//           </NavLink>
//         </footer>
//       </article>
//     </section>
//   );
// };

// export default Login;

import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";

const Login = () => {
  const initialState = {
    email: "",
    password: "",
  };

  const [loginData, setLoginData] = useState(initialState);
  const { email, password } = loginData;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.get("http://localhost:5000/users");

      const user = data.find((u) => u.email === email);

      if (!user) {
        toast.error("User not found!");
        
      }

      if (user.email==email && user.password === password) {
        toast.success("Login successful!");
        console.log(" User logged in:", user);
      } else {
        toast.error("Invalid password!");
      }
    } catch (error) {
      toast.error("Something went wrong: " + error.message);
    }
  };

  return (
    <section className="h-[90vh] w-[100vw] flex justify-center items-center">
      <article className="h-[450px] w-[400px] bg-white rounded-lg shadow-md flex flex-col justify-center">
        <header>
          <h1 className="text-[20px] font-semibold text-center">Login</h1>
        </header>

        <main>
          <form
            className="flex flex-col px-6 py-4.5 gap-2"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                className="border-2 border-[#eee] outline-0 rounded p-2"
                name="email"
                value={email}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                className="border-2 border-[#eee] outline-0 rounded p-2"
                name="password"
                value={password}
                onChange={handleInputChange}
              />
            </div>

            <div className="mt-4">
              <button
                type="submit"
                className="w-full border-2 border-[#eee] p-2 rounded-full text-md font-semibold cursor-pointer"
              >
                Login
              </button>
            </div>
          </form>
        </main>

        <footer className="m-3 flex justify-between text-sm">
          <NavLink to="/register">Don't have an account?</NavLink>
          <NavLink to="/Forget_password" className="text-red-400">
            Forgot password?
          </NavLink>
        </footer>
      </article>
    </section>
  );
};

export default Login;
