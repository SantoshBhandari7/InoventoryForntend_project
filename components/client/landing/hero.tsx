import Button from "@/components/common/ui/button.ui";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoArrowForward } from "react-icons/io5";
import { TbArrowForward } from "react-icons/tb";

const Hero = () => {
  return (
    <section className="relative h-[80vh]">
      <div>
        <Image
          src={"/heropage.png"}
          alt="Inventory heroSection page"
          fill
          className="object-right object-cover md:object-center z-1"
          loading="eager"
        />
      </div>
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      <div className="relative z-30">
        <div className="flex min-h-120 items-center px-5 md:px-10">
          <div className="max-w-xl px-12">
            <h1 className="flex flex-col gap-0.5 text-white font-bold text-4xl lg:5xl">
              <p>Smarter Inventory.</p>
              <p>
                <span className="text-blue-500">Better</span> Business.
              </p>
            </h1>
            <p className="text-sm font-normal text-gray-400 mt-2 tracking-wide">
              Manage your products , track stock and process orders <br /> with
              ease. Connect wholesalers and customer through <br /> our powerful
              inventory management system
            </p>
            <div className=" flex flex-row gap-2 mt-6 py-6">
              <Link
                href={"/register"}
                className="text-gray-300 text-md border rounded-md bg-blue-600 w-fit h-fit px-3 py-2 flex items-center transition-all duration-300 hover:scale-[1.05] "
              >
                Get Started <IoArrowForward />
              </Link>

              <Link
                href={"/products"}
                className="text-gray-300 text-md border rounded-md w-fit h-fit px-3 py-2 flex items-center bg-blue-600 transition-all duration-300 hover:scale-[1.05]"
              >
                Explore Products <IoArrowForward />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
