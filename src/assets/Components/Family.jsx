import React from "react";

const Family = () => {
  return (
    <div className="px-24   ">
      <br />
      <br></br>
      <br></br>
      <div className="border rounded-[20px] bg-blue-600 flex flex-col gap-4 h-fit py-8 justify-center items-center">
        <h1 className="text-white text-[35px]  font-sans font-bold text-center cursor-pointer">
          Ready to reconnect with your Poohan U
          <br />
          Family?
        </h1>
        <p className="font-semibold text-[20px] text-gray-300">
          Join thousand of Gurantees and spacial students
        </p>
        <p className="font-semibold text-[20px] text-gray-300">
          which they settle their self without any doubt and fear
        </p>
        <button className="bg-white rounded-lg h-14 text-[20px] mt-5 text-blue-600 font-bold w-60 hover:scale-125 transition delay-100  ease-in-out">
          Register with Us
        </button>
        
      </div>
    </div>
  );
};

export default Family;
