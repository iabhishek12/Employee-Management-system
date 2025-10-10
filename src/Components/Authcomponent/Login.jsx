
import axios from "axios";
import React, { useContext, useState } from "react";
import toast from "react-hot-toast";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthCOntextApi } from "../../Context/AuthContext";

const Login = () => {
  let { allUsers } = useContext(AuthCOntextApi);
  let navigate = useNavigate();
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
      // const { data } = await axios.get("http://localhost:5000/users");

      const user = allUsers?.find((u) => u.email === email);

      if (!user) {
        toast.error("User not found!");
      }
      if (user.email == email && user.password === password) {
        toast.success("Login successful!");
        console.log(" User logged in:", user);
        navigate("/");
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

        <footer className="m-3 flex justify-evenly text-sm">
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
