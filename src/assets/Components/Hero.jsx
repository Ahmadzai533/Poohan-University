import React from "react";
import "./hero.css";

const Hero = () => {
  return (
    <div className=" hero1    ">
      <div className=" hero  flex items-center justify-center flex-col  ">
        <div className="relative  inset-0 w-full h-full  py-8 bg-black/40 rounded-b-[30px]">
          <h1 className=" text-center  text-[60px]  font-bold text-white py-4">
            About Poohan Uinversity<br></br>
            Enhance your skill
          </h1>
          <p className="text-center text-[25px] text-white font-bold ">
            One of the most famuse University in the kabul and<br></br> have a
            variable faculties including
            <span className="font-extrabol text-white ml-2">
              Artificail intelligence
            </span>
          </p>
          <div className="flex gap-8 mt-10 items-center justify-center">
            <button
              className="bg-blue-800 w-[140px]  rounded-lg  p-3 font-bold hover:bg-blue-500  transition-all
        text-white"
            >
              Our Story
            </button>
            <button
              className="bg-gray-300  w-[130px]  rounded-lg p-3 font-extrabold hover:bg-blue-500  transition-all
        "
            >
              Contuct Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
