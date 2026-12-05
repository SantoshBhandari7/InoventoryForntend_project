import Link from "next/link";
import React from "react";

const NavLink = ({
  item: { label, link },
}: {
  item: { label: string; link: string };
}) => {
  return (
    <Link href={link}>
      <span className="text-lg font-semibold text-gray-900 hover:text-sky-600">
        {label}
      </span>
    </Link>
  );
};

export default NavLink;
