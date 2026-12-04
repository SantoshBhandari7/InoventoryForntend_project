import React from "react";

interface IProps {
  icon: React.ReactNode;
  name: string;
  description: string;
}

const AboutCard = ({ icon, name, description }: IProps) => {
  return (
    <div
      className={`border border-sky-400 w-full p-6 flex flex-col gap-3 items-center rounded-md hover:transition-all duration-300 hover:scale-[1.05]`}
    >
      <p className="text-blue-600 font-bold mb-1">{icon}</p>
      <p className="text-md font-bold text-black">{name}</p>
      <p className="line-clamp-2 font-serif text-sm text-gray-600">
        {description}
      </p>
    </div>
  );
};

export default AboutCard;
