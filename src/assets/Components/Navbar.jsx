import React from "react";
// import image from "./logo.jpeg";
import { Flag, Search, User, Settings } from "lucide-react";
import "./navbar.css";

const Navbar = () => {
  return (
    <div className="  navbar flex items-center pl-8 pr-4  bg-white shadow justify-between rounded-t-lg  ">
      <div className="gap-6 flex  justify-between pl-10 ">
        <h1 className=" border-lg   px-2 rounded-lg gap-3 flex justify-center font-extrabold text-blue-500  ">
          <Flag className="font-extrabold w-6" />
          Poohan U
        </h1>
        {/* <img src={image} alt="" className="h-[80px] w-[100px]" /> */}
        <ul className="flex gap-12 justify-center pl-10 font-bold  ">
          <li className="hover:text-blue-700 hover:scale-110 transition delay-75 ">Home</li>
          <li className="hover:text-blue-700 hover:scale-110 transition delay-75 ">About</li>
          <li className="hover:text-blue-700 hover:scale-110 transition delay-75 ">Network</li>
          <li className="hover:text-blue-700 hover:scale-110 transition delay-75 ">Events</li>
        </ul>
      </div>
      <div className="flex items-center justify-center gap-4 p-3 mr-4 ">
        <div className="  flex justify-center items-center rounded-lg ">
          <label for="search">
            <Search className=" relative left-8 w-5 text-gray-600  " />
          </label>
          <input
            type="text"
            placeholder="Search something"
            className="  px-2 py-1 pl-10 rounded-lg  bg-gray-200 focus:outline-blue-500"
            name="search"
          />
        </div>
        <button className="p-2 px-4 bg-blue-600 rounded-lg text-white font-bold hover:bg-blue-400">
          join now
        </button>

        <h1 className="ronded bg-yellow-100 rounded-full border-lg p-3">
          <User />
        </h1>
      </div>
    </div>
  );
};

export default Navbar;
