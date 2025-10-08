import React from "react";

const Hero = () => {
  return (
    <section className="flex items-center justify-between bg-blue-700 text-white min-h-screen px-8 py-16">
      <div  className="w-[60%] space-y-6 text-center md:text-left p-8">
        <h1 className="text-4xl md:text-6xl font-bold">
          Welcome to <span className="text-red-400">Home</span>
        </h1>
        <p className="text-xl  text-gray-100">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nisi nihil molestias
           magnam aliquid nemo consequuntur aspernatur vel perferendis illo nostrum.
        </p>

        <div className="flex gap-8 justify-center ">
          <button className="text-red-400 bg-blue-800 px-6 py-3 rounded-lg font-semibold">
            Get Started
          </button>
          <button className="text-red-400 bg-blue-800 px-6 py-3 rounded-lg font-semibold">
            Learn More
          </button>
        </div>
      </div>

    
      <div className=" mt-10  flex justify-center">
        <img
          src="/./src/assets/vecteezy_digital-marketing-strategies_34606054-removebg-preview.png"
          alt="Hero Illustration"
          className="w-full  rounded-lg shadow  "
          
        />
      </div>
    </section>
  );
};

export default Hero;
