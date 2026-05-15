import React from "react";
import { useId, useMemo, useState } from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

const Shop = ({ addToCart }) => {
  const searchId = useId();
  const editFormId = useId();
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [formValues, setFormValues] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
    rating: "4",
  });
  const [saving, setSaving] = useState(false);

  const { products, loading, error, updateProduct } = useProducts();

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase().trim();
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesSearch =
        normalizedQuery === "" ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [products, category, searchQuery]);

  const handleEditOpen = (product) => {
    setEditingProduct(product);
    setFormValues({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      image: product.image,
      description: product.description || "",
      rating: product.rating?.toString() || "4",
    });
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    if (!editingProduct) return;
    setSaving(true);
    try {
      await updateProduct(editingProduct.id, {
        name: formValues.name,
        price: Number(formValues.price),
        category: formValues.category,
        image: formValues.image,
        description: formValues.description,
        rating: Number(formValues.rating),
      });
      setEditingProduct(null);
    } finally {
      setSaving(false);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-12">
        <p className="text-xs tracking-widest uppercase mb-2 font-medium">
          The Collection
        </p>
        <h2 className="text-5xl font-serif font-medium mb-2">
          Shop<span className="text-antique-rose">.</span>
        </h2>
        <p className="text-sm text-neutral-500">
          {products.length} pieces available
        </p>
      </div>

      <div className="border-t border-b py-6 mb-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="w-full md:w-64">
          <label htmlFor={searchId} className="sr-only">
            Search products
          </label>
          <div className="flex items-center border-b border-neutral-300 pb-2">
            <svg
              className="w-4 h-4 mr-2 text-neutral-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
            <input
              id={searchId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent border-none outline-none w-full text-sm placeholder:text-neutral-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-xs tracking-widest uppercase font-medium">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`${category === cat ? "border-b-2 border-dried-thyme pb-1 text-dried-thyme" : "pb-1 hover:text-antique-rose transition-colors"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="text-center text-neutral-500">Loading products…</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p className="text-center text-neutral-500">
          No products match your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              onEdit={handleEditOpen}
            />
          ))}
        </div>
      )}

      {editingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 px-4 py-10">
          <div className="mx-auto max-w-3xl rounded-3xl bg-champagne p-8 shadow-2xl">
            <h3 className="text-2xl font-serif mb-4">Edit product</h3>
            <form onSubmit={handleUpdate} id={editFormId} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                  Name
                  <input
                    name="name"
                    value={formValues.name}
                    onChange={handleInputChange}
                    className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
                    required
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                  Price
                  <input
                    name="price"
                    type="number"
                    value={formValues.price}
                    onChange={handleInputChange}
                    className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
                    required
                  />
                </label>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                  Category
                  <input
                    name="category"
                    value={formValues.category}
                    onChange={handleInputChange}
                    className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
                    required
                  />
                </label>
                <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                  Rating
                  <input
                    name="rating"
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formValues.rating}
                    onChange={handleInputChange}
                    className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
                  />
                </label>
              </div>
              <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                Image URL
                <input
                  name="image"
                  value={formValues.image}
                  onChange={handleInputChange}
                  className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
                  required
                />
              </label>
              <label className="block text-xs uppercase tracking-[0.35em] text-neutral-500">
                Description
                <textarea
                  name="description"
                  value={formValues.description}
                  onChange={handleInputChange}
                  className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none resize-none h-28"
                />
              </label>
              <div className="flex items-center gap-4 justify-end">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="text-sm uppercase tracking-widest border-b border-neutral-500 py-2 px-4"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-dried-thyme text-champagne py-3 px-6 text-sm uppercase tracking-widest hover:bg-opacity-90 transition-colors"
                >
                  {saving ? "Saving…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default Shop;
