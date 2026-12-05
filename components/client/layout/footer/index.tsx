import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer className="min-w-full justify-between bg-gray-700 pt-10 text-white h-120 sm:items-center sm:justify-center sm:h-120 lg:h-60">
      <div className="mx-auto grid max-w-7xl px-18 grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-2">
          <p className="text-xl font-bold text-sky-600">Inventory Shop</p>
          <p className="max-w-xs text-sm leading-6 text-gray-200 mb-4">
            Smarter Inventory. Better Business
          </p>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-2">
          <h2 className="text-xl font-semibold text-gray-400">Quick Links</h2>
          <div className="flex  sm:flex-row md:flex-col lg:flex-col gap-1.5 ">
            <Link href={"/"} className=" hover:text-blue-500">
              Home
            </Link>
            <Link href={"/about-us"} className=" hover:text-blue-500">
              About
            </Link>
            <Link href={"/products"} className=" hover:text-blue-500">
              Products
            </Link>
            <Link href={"/contact-us"} className=" hover:text-blue-500">
              Contact
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-2">
          <h2 className="text-xl font-semibold text-gray-400">Legal</h2>
          <div className="flex  sm:flex-row md:flex-col lg:flex-col gap-1.5 ">
            <Link href={"/"} className=" hover:text-blue-500">
              Privacy Policy
            </Link>
            <Link href={"/"} className=" hover:text-blue-500">
              Terms & Service
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-center lg:items-start gap-2">
          <h2 className="text-xl font-semibold text-gray-400">Support</h2>
          <div className="flex  sm:flex-row md:flex-col lg:flex-col gap-1.5 ">
            <Link href={"/"} className=" hover:text-blue-500">
              Help Center
            </Link>
            <Link href={"/contact-us"} className=" hover:text-blue-500">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t mt-2 border-black">
        <p className="px-18 py-2 text-md text-gray-400">
          &copy; 2026 InventoryPro. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
