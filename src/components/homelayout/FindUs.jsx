import React from "react";
import { FaFacebook, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-semibold">Find Us On</h2>
      <div className="join join-vertical w-full space-y-3">
        <button className="btn bg-base-100  justify-start join-item"><FaFacebook className=""></FaFacebook>  <span className="text-accent">Facebook</span></button>
        <button className="btn bg-base-100  justify-start join-item"><FaTwitter className=""></FaTwitter> <span className="text-accent">Twitter</span></button>
        <button className="btn bg-base-100  justify-start join-item"><FaInstagram className=""/><span className="text-accent">Instagram</span></button>
      </div>
    </div>
  );
};

export default FindUs;
