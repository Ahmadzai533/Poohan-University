import React from "react";
import {
  Users,
  UserSquare2Icon,
  UsersRoundIcon,
  Globe,
  FlagOff,
} from "lucide-react";

const Card = () => {
  return (
    <div className="flex justify-center flex-wrap   ">
      <div className="  bg-slate-100 flex flex-col items-center w-[385px] rounded-l-2xl  bg-black-400  gap-4 p-10">
        <h1 className="font-bold">
          <Users className="w-8 h-8 text-blue-700 gap-3" />
        </h1>
        <h1 className="font-extrabold text-[40px]   ">
          20k<span className="font-extrabold text-blue-600">+</span>
        </h1>
        <h3 className="text-gray-700 font-semibold">GLOBAL RINK</h3>
      </div>
      <div className="  bg-slate-100 flex flex-col items-center w-[385px]   bg-black-400 border p-10 gap-4">
        <h1 className="font-bold">
          <Globe className="w-8 h-8 text-blue-700" />
        </h1>
        <h1 className="font-extrabold text-[40px]   ">
          50k<span className="font-extrabold text-blue-600">+</span>
        </h1>
        <h3 className="text-gray-600 font-semibold">GLOBAL CHAPTERS</h3>
      </div>
      <div className="  bg-slate-100 flex flex-col items-center w-[385px]  rounded-r-2xl justify-center  bg-black-400 border p-10 gap-4">
        <h1 className="font-bold">
          {" "}
          <FlagOff className="w-8 h-8 text-blue-700" />
        </h1>
        <h1 className="font-extrabold text-[40px]  ">
          40k<span className="font-extrabold text-blue-600">+</span>
        </h1>
        <h3 className="text-gray-600 font-semibold">YEARS OF EXCLLENCE</h3>
      </div>
    </div>
  );
};

export default Card;
