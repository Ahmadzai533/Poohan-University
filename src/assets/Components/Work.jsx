import React from "react";
import { UserCheck2, History } from "lucide-react";

const Work = () => {
  return (
    <div >
      <h1 className="text-[40px] font-bold pl-24 ">Our Mission & History</h1>

      <p className="border border-blue-800 bg-blue-600 ml-24  mt-2 rounded-full h-[7px] w-[80px]"></p>
      <br></br>
      <div className="flex gap-5 flex-wrap  ">
        <div className="bg-white flex border rounded-2xl hover:shadow-xl transition-all
         p-5 pl-8 ml-24  mt-3 flex-col w-[580px]  gap-5">
          <h1 className="mt-5">
            <UserCheck2 className="w-10 h-10 text-blue-800" />
          </h1>
          <h1 className="font-bold text-[20px] mt-6">Our Mission</h1>
          <p className="text-gray-600 font-semibold font-sans ">
            To cultivate a lifelong relationship between Kabul Polytechnic
            <br></br>
            University and its alumni, fostering a global community<br></br>{" "}
            dedicated to professional growth, mentorship,<br></br> and
            institutional support.
          </p>
        </div>
        <div className="bg-white flex border  hover:shadow-xl transition-all
         rounded-2xl p-5 pl-8  h-[300px] mt-3 flex-col w-[580px] gap-5">
          <h1 className="mt-5">
            <History className="w-10 h-10 text-blue-600" />
          </h1>
          <h1 className="font-bold text-[20px] mt-6">Our Mission</h1>
          <p className="text-gray-600 font-semibold font-sans ">
            To cultivate a lifelong relationship between Kabul Polytechnic
            <br></br>
            University and its alumni, fostering a global community<br></br>{" "}
            dedicated to professional growth, mentorship,<br></br> and
            institutional support.
          </p>
        </div>
      </div>

      <br></br>
    </div>
  );
};

export default Work;
