import React from "react";
import logo from "../assets/logo.png";
import {format} from "date-fns"
const Header = () => {
  return (
    <div className="flex justify-center items-center flex-col m-5 gap-2">
      <img className="w-[400px]" src={logo} alt="" />
      <p className="text-accent">Journalism Without Fear or Favour</p>
      <p className="text-xl font-semibold ">{format(new Date(),"EEEE, MMMM d, y")}</p>
    </div>
  );
};

export default Header;
