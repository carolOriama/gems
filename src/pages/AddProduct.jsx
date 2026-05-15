import React from "react";
import { useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../context/ProductContext";

const AddProduct = () => {
  const formId = useId();
  const navigate = useNavigate();
  const { addProduct } = useProducts();
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
    rating: "4",
  });
  const [status, setStatus] = useState({
    success: "",
    error: "",
    loading: false,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ success: "", error: "", loading: true });

    try {
      await addProduct({
        ...formData,
        price: Number(formData.price),
        rating: Number(formData.rating),
      });
      setStatus({
        success: "Product published successfully.",
        error: "",
        loading: false,
      });
      formRef.current?.reset();
      setFormData({
        name: "",
        price: "",
        category: "",
        image: "",
        description: "",
        rating: "4",
      });
      navigate("/shop");
    } catch (error) {
      setStatus({
        success: "",
        error: error.message ?? "Unable to publish product.",
        loading: false,
      });
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-14">
      <div className="mb-12">
        <p className="text-xs tracking-widest uppercase mb-2 text-neutral-500">
          Admin portal
        </p>
        <h1 className="text-5xl font-serif font-medium mb-3">
          Add a product<span className="text-antique-rose">.</span>
        </h1>
        <p className="text-sm text-neutral-500">
          Fill in the details below to publish a new piece to the shop.
        </p>
      </div>

      <form
        ref={formRef}
        id={formId}
        onSubmit={handleSubmit}
        className="space-y-10"
      >
        <div className="grid gap-10 md:grid-cols-2">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Product name *
            </span>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Linen Denim Jacket"
              required
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Price ($) *
            </span>
            <input
              name="price"
              type="number"
              value={formData.price}
              onChange={handleChange}
              placeholder="89"
              required
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
            />
          </label>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Category *
            </span>
            <input
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
              placeholder="Outerwear"
              required
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Image URL *
            </span>
            <input
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://..."
              required
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
            Description
          </span>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="A short, evocative description..."
            rows="4"
            className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none resize-none"
          />
        </label>

        <div className="grid gap-10 md:grid-cols-2">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Rating
            </span>
            <input
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={handleChange}
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none"
            />
          </label>
          <div className="block">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Badge
            </span>
            <select
              name="badge"
              value="none"
              disabled
              className="mt-2 w-full border-b border-neutral-300 bg-transparent pb-2 text-base outline-none cursor-not-allowed"
            >
              <option>None</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 items-center">
          <button
            type="submit"
            disabled={status.loading}
            className="bg-dried-thyme text-champagne py-4 px-8 uppercase text-sm tracking-widest hover:bg-opacity-90 transition-colors"
          >
            {status.loading ? "Publishing…" : "Publish Product"}
          </button>
          <span className="text-sm text-neutral-500">
            or cancel and return once complete.
          </span>
        </div>

        {status.success && (
          <p className="text-sm text-green-600">{status.success}</p>
        )}
        {status.error && <p className="text-sm text-red-600">{status.error}</p>}
      </form>
    </section>
  );
};

export default AddProduct;
