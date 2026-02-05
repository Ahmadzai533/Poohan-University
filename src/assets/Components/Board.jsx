import React from "react";
import image from "./Teacher.png";
// import  imgData from "./Image";

const Board = (item) => {
  return (
    <div>
      <h1 className="text-[33px] font-bold  text-center mb-4 ">
        Meet The Board
      </h1>

      <p className="font-semibold text-gray-600 text-center">
        The dedicated alumni leading our association toward a brighter, more
        connected <br></br>future.
      </p>
      <br></br>
      <div className="flex flex-wrap gap-10 ml-24  ">
        <div className="bg-white flex flex-col items-center border  pb-2 hover:border-blue-600 rounded-[10px]  gap-3 w-fit">
        <img src={image} alt="" className="rounded-t-lg" />
        <h1 className="font-bold  text-[20px]">Ahmad Shah</h1>
        <h2 className="text-blue-800 font-semibold ">PRESIDENT</h2>
        <p className="text-gray-600 text-[15px]">Class of 1995, Civil Engineering</p>
         </div>
       
        <div className="bg-white flex flex-col items-center border  pb-2 hover:border-blue-600 rounded-[10px]  gap-3 w-fit">
        <img src={image} alt="" className="rounded-t-lg" />
        <h1 className="font-bold  text-[20px]">Ahmad Shah</h1>
        <h2 className="text-blue-800 font-semibold ">PRESIDENT</h2>
        <p className="text-gray-600 text-[15px]">Class of 1995, Civil Engineering</p>
         </div>
       
        <div className="bg-white flex flex-col items-center pb-2 border  hover:border-blue-600 rounded-[10px]  gap-3 w-fit">
        <img src={image} alt="" className="rounded-t-lg" />
        <h1 className="font-bold  text-[20px]">Ahmad Shah</h1>
        <h2 className="text-blue-800 font-semibold ">PRESIDENT</h2>
        <p className="text-gray-600 text-[15px]">Class of 1995, Civil Engineering</p>
         </div>
         
    
      <div className="bg-white flex flex-col items-center border  hover:border-blue-600 rounded-[10px] pb-2  gap-3 w-fit">
        <img src={image} alt="" className="rounded-t-lg" />
        <h1 className="font-bold  text-[20px]">Ahmad Shah</h1>
        <h2 className="text-blue-800 font-semibold ">PRESIDENT</h2>
        <p className="text-gray-600 text-[15px]">Class of 1995, Civil Engineering</p>
         </div>
       
              
            
           
           
    
            </div>
    </div>
  );
};

export default Board;
