import { Flag, Flower2, Mail, MapPin, School, Sparkle } from "lucide-react";
import "./Footer.css";

import React from "react";

const Footer = () => {
  return (
    <div>
      <div className=" border-gray-400 bg-white flex   h-[300px] justify-between  ">
        <div className="flex justify-around w-[40%]">
          <div className="pt-10 ">
            <div className="flex ">
              <h1 className=" border-lg  rounded-lg gap-4 flex justify-center font-extrabold text-blue-500  ">
                <Flag className="font-extrabold w-6 " />
                Poohan U
              </h1>
            </div>
            <br></br>
            <p className="text-base/8 text-gray-600 text-[14px]">
              Empowering graduates, building
              <br /> bridges, and sustaining the legacy of
              <br />
              Kabul Polytechnic University.
            </p>
          </div>
          <div className="pt-10">
            <h1 className="font-bold "> Quick Links</h1>
            <p className="text-base/8 mt-4 text-gray-600 text-[14px]">
              About Us
              <br /> Board Members
              <br /> Our History
              <br /> Global Chapters
            </p>
          </div>
        </div>
        <div className="flex justify-around w-[50%] ">
          <div className="pt-10">
            <h1 className="font-bold">Community</h1>
            <p className="text-base/8 mt-4 text-gray-600 text-[14px] ">
              Join Now
              <br /> Events Calendar
              <br /> Success Stories
              <br /> Job Board
            </p>
          </div>
          <div className="pt-10 ">
            <h1 className="font-bold">Contuct</h1>
            <p className="text-base/8 mt-4 text-gray-600 text-[14px] justify-center items-center gap-3 flex">
              <Mail className="w-4" />
              Contact mail contact@kpualumni.edu.af
            </p>
            
            <p className="flex justify-center items-center text-gray-600 gap-3 text-[14px]">
              <MapPin className="w-4" /> location_on Kabul Polytechnic
              University,
              <br /> Kabul, AF
            </p>
            <div className="flex items-center  gap-8 mt-5 text-gray-600">
              <Sparkle /> <Flower2 /> <School />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border h-24 flex justify-between pt-8">
        <p className="text-[13px] pl-14 text-gray-600  ">
          © 2024 Kabul Polytechnic University Alumni Association. All rights
          reserved.
        </p>

        <div className="gap-10">
          <a
            href="/privicy"
            className=" hover:underline  text-gray-600 decoration-1 text-[13px] pr-10"
          >
            Privacy Policy
          </a>
          <a
            href="/term"
            className=" hover:underline text-gray-600 text-[13px] decoration-1 pr-10"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
