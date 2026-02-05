import React from "react";
import image from './teach.png';
import {NotebookIcon,ArrowRight} from "lucide-react"

const Service = () => {
  return (
    <div className="flex pl-10 ml-24 mr-24 bg-white w-fit gap-16  rounded-2xl" >
        <div className="flex flex-col gap-5 pt-6 pb-6  w-[700px]">
      <h1 className="mt-6 font-bold"> <NotebookIcon className="w-10 h-10 text-blue-500"/></h1>
      <h1 className="text-[25px] font-extrabold ">Massage from chancellor</h1>
      <p className="font-bold text-gray-600 font-sans space-x-10">
        "The strength of Kabul Polytechnic University lies in the success of its<br></br>
        alumni. Our graduates carry the legacy of our rigorous academic<br></br>
        standards to every corner of the world. The Alumni Association is the<br></br>
        beating heart of our extended family, ensuring that no matter where<br></br>
         your
        career takes you, you remain connected to your roots."
      </p>
      <h3 className="font-extrabold">Prof.Dr.Abdul Rahaman</h3>
      <p className="text-gray-600 font-semibold"> Chancellor, Kabul Polytechnic University</p>
      <h3 className="font-bold text-blue-600 flex gap-4 ">READ FULL MESSAGE  <ArrowRight/></h3>
      </div>
      <div>

        <img src={image} alt=""  className="h-[450px] w-[400px] rounded-r-2xl"/>
      </div>
    </div>
  );
};

export default Service;
