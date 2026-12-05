import React from "react";
import NavLinks from "./nav-content";
import AuthSection from "@/components/common/ui/auth-section";

const NavBar = () => {
  return (
    <nav className="hidden bg-white lg:flex h-16 w-full border-b border-gray-300 items-center px-18 py-1 justify-between shadow">
      <div className="h-16 w-fit flex items-center">
        <p className=" text-lg text-sky-600 font-bold">Inventory Shop</p>
      </div>
      <NavLinks />
      <AuthSection />
    </nav>
  );
};

export default NavBar;
