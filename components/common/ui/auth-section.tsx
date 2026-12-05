import Image from "next/image";
import React from "react";

const AuthSection = () => {
  return (
    <div className="flex justify-center items-center gap-2">
      <div
        title="profile"
        className="h-12 w-14 rounded-full border border-sky-600 p-0.5 overflow-clip"
      >
        <Image
          src={"/profile.png"}
          alt="profile image"
          width={600}
          height={600}
          className="h-full w-full rounded-full"
        />
      </div>
      <div className="mt-1">
        <p className="font-semibold text-lg text-gray-600">Ram Shah</p>
        <p className="cursor-pointer text-md font-semibold text-red-500">
          Logout
        </p>
      </div>
    </div>
  );
};

export default AuthSection;
