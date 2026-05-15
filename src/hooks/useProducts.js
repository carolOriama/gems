import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/products";

export const useProductData = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Unable to load products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message ?? "Fetch error");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addProduct = async (product) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!res.ok) {
      throw new Error("Failed to add product");
    }

    const created = await res.json();
    setProducts((prev) => [...prev, created]);
    return created;
  };

  const updateProduct = async (id, changes) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    });

    if (!res.ok) {
      throw new Error("Failed to update product");
    }

    const updated = await res.json();
    setProducts((prev) =>
      prev.map((product) => (product.id === id ? updated : product)),
    );
    return updated;
  };

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
  };
};
