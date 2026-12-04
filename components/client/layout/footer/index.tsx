import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="min-w-full bg-gray-700 px-6 pt-10 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="max-w-xs text-sm leading-6 text-gray-200 mb-4">
            Smarter Inventory. Better Business
          </p>
        </div>
        <div className="flex flex-col items-center lg:items-start">
          <h2>Quick Links</h2>
          <div className="flex gap-3">
            <Link href={"/"}>Home</Link>
            <Link href={"/about-us"}>About</Link>
            <Link href={"/products"}>Products</Link>
            <Link href={"/contact-us"}>Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
