import React, { createContext, useContext } from "react";
import { useProductData } from "../hooks/useProducts";

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const productData = useProductData();

  return (
    <ProductContext.Provider value={productData}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }
  return context;
};
