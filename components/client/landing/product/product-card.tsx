import { IProduct } from "@/types/product.types";
import Link from "next/link";
import React from "react";
import { TbCurrencyRupeeNepalese } from "react-icons/tb";

interface IProps {
  product: IProduct;
}

const ProductCard = ({
  product: { name, description, price, stock, _id },
}: IProps) => {
  return (
    <main>
      <section className="flex">
        <article className="min-w-70 sm:max-w-80 border border-gray-300 p-1.5 rounded-ms relative">
          <div className="px-1">
            <p className="text-lg font-semibold text-gray-600 mt-2 line-clamp-1">
              {name}
            </p>
            <p className="text-md text-gray-600 flex gap-1 items-center">
              <TbCurrencyRupeeNepalese size={15} /> {price}
            </p>
            <p className="text-md text-gray-600">{stock}</p>
            <p className="line-clamp-3 text-sm leading-4.5 mb-4 text-gray-500">
              {description}
            </p>
          </div>
          <Link
            href={`/products/${_id}?q=${name}&d=${description}`}
            className="w-fit"
          >
            <button className="py-3 text-center w-full text-gray-700 text-lg cursor-pointer">
              View Details
            </button>
          </Link>
        </article>
      </section>
    </main>
  );
};

export default ProductCard;
