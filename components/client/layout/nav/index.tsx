import React from "react";
import NavLinks from "./nav-content";

const NavBar = () => {
  return (
    <nav className="hidden lg:flex h-18 w-full border-b border-gray-300 items-center px-18 justify-center shadow">
      <div className="h-16 w-fit flex items-center">
        <p className=" text-lg text-sky-600 font-bold">Inventory Shop</p>
      </div>
      <NavLinks />
      {/* <AuthSection/> */}
    </nav>
  );
};

export default NavBar;
