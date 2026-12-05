"use client";
import React from "react";
import SectionHeader from "../section-header";
import ProductLists from "./product-list";

const FeatureProduct = () => {
  return (
    <div>
      <SectionHeader
        title="Featured Products"
        subtitle="Discover our featured Project"
        link="/products"
      />

      <div>
        <ProductLists />
      </div>
    </div>
  );
};

export default FeatureProduct;
