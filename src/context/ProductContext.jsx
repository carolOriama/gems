import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS_API } from "../config/api";
import { MOCK_PRODUCTS } from "../data/mockCatalog";
import { resolveProductImageUrl } from "../utils/productImages";

export const ProductData = createContext();

const normalizeProduct = (product) => ({
  ...product,
  image: resolveProductImageUrl(
    product.image,
    product.name,
    product.category,
    product.id,
    product.description,
  ),
});

const BACKUP_TEST_DATA = MOCK_PRODUCTS;

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(PRODUCTS_API);
        if (!response.ok) throw new Error(`Status: ${response.status}`);
        const data = await response.json();
        
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.map(normalizeProduct));
        } else {
          setProducts(BACKUP_TEST_DATA.map(normalizeProduct));
        }
        setError(null);
      } catch (err) {
        console.warn("API Server unreached, utilizing expanded mockup test data engine.");
        setProducts(BACKUP_TEST_DATA.map(normalizeProduct));
        setError("Could not reach API. Showing offline catalog — run npm run server (port 5000)."); 
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const updateProduct = async (id, updatedData) => {
    try {
      const response = await fetch(`${PRODUCTS_API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) throw new Error("Failed to write patch update.");
      const freshProduct = normalizeProduct(await response.json());

      setProducts((prev) =>
        prev.map((item) => (item.id == id ? { ...item, ...freshProduct } : item))
      );
      return freshProduct;
    } catch (err) {
      const localUpdated = normalizeProduct({ id, ...updatedData });
      setProducts((prev) =>
        prev.map((item) =>
          item.id == id ? { ...item, ...localUpdated } : item
        )
      );
      return localUpdated;
    }
  };

  const addProduct = async (newProductData) => {
    try {
      const response = await fetch(PRODUCTS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProductData),
      });
      if (!response.ok) throw new Error("Failed to post product.");
      const created = normalizeProduct(await response.json());
      setProducts((prev) => [...prev, created]);
      return created;
    } catch (err) {
      const created = normalizeProduct({
        ...newProductData,
        id: newProductData.id || Date.now(),
      });
      setProducts((prev) => [...prev, created]);
      return created;
    }
  };

  return (
    <ProductData.Provider value={{ products, loading, error, updateProduct, addProduct }}>
      {children}
    </ProductData.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductData);
  if (!context) throw new Error("useProducts must be inside ProductProvider");
  return context;
};
