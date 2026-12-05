import { getProduct } from "@/api/product.api";
import Loading from "@/components/common/ui/loading.ui";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import ProductCard from "./product-card";
import { IProduct } from "@/types/product.types";

const ProductLists = () => {
  const { isLoading, data, isError, error } = useQuery({
    queryFn: getProduct,
    queryKey: ["get-all-products"],
  });
  return (
    <div className="min-h-70">
      {isError && <Loading />}
      {!isLoading &&
        data?.data?.products &&
        data?.data?.products.length === 0 && <p>Products Not Found</p>}
      {!isLoading &&
        data?.data?.products &&
        data?.data?.products.length > 0 && (
          <div>
            {data?.data?.products?.map((product: IProduct) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
    </div>
  );
};

export default ProductLists;
